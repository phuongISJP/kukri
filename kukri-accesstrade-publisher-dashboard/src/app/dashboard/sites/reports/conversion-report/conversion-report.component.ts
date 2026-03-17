import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {DatePipe} from '@angular/common';

import {Store} from '@ngrx/store';
import {forkJoin, Observable, Subscription} from 'rxjs';
import {takeUntil} from 'rxjs/operators';

import {
    AlertsService,
    apiParamValueSeparator,
    AuthService,
    CampaignService,
    cancel,
    ConfirmDialogComponent,
    conversionLocalizationMessages,
    ConversionReportConditions,
    conversionStatus,
    ConversionSummary,
    CountryService,
    CreativeService,
    DateRangePickerService,
    defaultPeriodForDailyReport,
    EmailCountryCode,
    FileService,
    GoogleChartsService,
    Item,
    ItemGroup,
    ItemValuesPipe,
    LocalizationService,
    localStorageName,
    MomentService,
    periodBase,
    PopupConfiguration,
    PublisherAccountService,
    ReferralService,
    reportLeave,
    ReportService,
    ResponseStatusCodes,
    SiteService,
    supportPage,
} from '../../../../shared';
import {DateBasedReportComponent} from '../date-based-report.component';
import {AppState} from '../../../../store/app.state';
import {selectIsLoadingLargeReport} from '../../../../store/selectors/report.selectors';
import {updateIsLoadedReport, updateIsLoadingLargeReport} from '../../../../store/actions/report.actions';
import {CanComponentDeactivate} from '../../../../shared/guards/large-report.guard';
import {TakeUntilDestroy} from '../../../../shared/decorators';
import {MatDialog} from "@angular/material/dialog";
import {selectPublisherCurrency} from "../../../../store/selectors/account.selectors";

const localizationStringEmailVerificationMessage: string = 'emailVerificationMessage';
const localizationEmailVerificationSupportPageParameterName: string = 'supportPage';
const datePipeDateFormat = 'MMM dd, yyyy';
const LARGE_REPORT_TIME_OUT = 15000;

@Component({
    templateUrl: 'conversion-report.component.html',
    styleUrls: ['./conversion-report.component.scss'],
})
@TakeUntilDestroy
export class ConversionReportComponent extends DateBasedReportComponent implements OnInit, OnDestroy, CanComponentDeactivate {

    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionSummary: ConversionSummary;
    totalConversionsCount = 0;
    campaignCount = 0;
    totalReward = 0;
    summaryPeriodText = 'Last 7 days';

    currencyCode = '';
    paymentDate = '';
    paramValue = '';

    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup = false;
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    campaignId: number;
    customerType: string;
    isShowCampaignSummary = true;
    isShowCampaignConversion = false;
    isDisablePeriodAndCampaign = false;
    readonly dateTypes: ItemGroup[] = [
        new ItemGroup(periodBase.conversionDate),
        new ItemGroup(periodBase.confirmationDate),
        new ItemGroup(periodBase.paidDate)
    ];
    selectedDateType: Item = this.dateTypes[0];
    selectedCampaigns: ItemGroup[] = [];
    isDefaultResult = true;
    isNoData = false;
    invoiceNumber = '';
    emailCountryCode: EmailCountryCode;
    selectedSelectors: Item[] = [];
    isLoadingLargeReport = false;
    subscriptions: Subscription[] = []

    private componentDestroy: () => Observable<unknown>;

    constructor(
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        googleChartsService: GoogleChartsService,
        protected referralService: ReferralService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        protected publisherAccountService: PublisherAccountService,
        private authService: AuthService,
        private route: ActivatedRoute,
        private itemValuesPipe: ItemValuesPipe,
        private datePipe: DatePipe,
        private alertService: AlertsService,
        private store: Store<AppState>,
        private dialog: MatDialog,
    ) {
        super(creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService,
          localizationService, fileService, countryService, publisherAccountService);
        this.selectedConversionStatus = new Item(this.conversionStatus.approved);
    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions(localStorageName.conversionReport);
        this.setRangePicker();
        this.loadCampaigns();
        this.loadZoneId();
        this.setCurrency();
        this.findReportByInvoiceAndPaymentDate();
        this.findReportByInvoiceAndPeriods();
        this.initConversionStatus();
        this.checkAccountActivated();
        this.invoiceNumber = this.conditions.invoiceNumber;
        this.getEmailCountryCode();

        this.updateSummaryPeriodText();
        this.showReport();

        const isLoadingLargeReportSub = this.store.select(selectIsLoadingLargeReport)
            .pipe(takeUntil(this.componentDestroy()))
            .subscribe({
                next: (isLoadingLargeReport) => {
                    this.isLoadingLargeReport = isLoadingLargeReport;
                },
                error: (error) => {
                    console.warn('Failed to load isLoadingLargeReport from store:', error);
                }
            });
        this.subscriptions.push(isLoadingLargeReportSub);
    }

    ngOnDestroy() {
        this.subscriptions.forEach( sub => sub.unsubscribe() )
    }

    checkAccountActivated() {
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherAccountService.isAccountActivated().subscribe(
            (isAccountActivated: boolean) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if (this.isShowEmailVerificationPopup) {
                    this.disableScrollingForBody();
                    this.setEmailVerificationPopupConfiguration();
                } else {
                    this.initConversionData();
                }
            }
        );
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = 'Please confirm your email';
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = 'Resend Activation Link';
        const message: { [key: string]: string } = {};
        message[localizationEmailVerificationSupportPageParameterName] = supportPage;
        this.localizationService.localizeWithParameters(localizationStringEmailVerificationMessage, message).subscribe(
            (localizedString: string) => {
                this.emailVerificationPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    resendActivationLinkEmail() {
        this.isLoading = true;
        this.authService.resendActivationLinkBy(this.emailCountryCode).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            },
            (error: Response) => {
                if (error.status == ResponseStatusCodes.notFound) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            }
        );
    }

    initConditions() {
        const fromDate: string = this.momentService.getDateDaysBefore(defaultPeriodForDailyReport - 1);
        const toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions();
        this.conditions.fromDate = fromDate;
        this.conditions.toDate = toDate;
        this.conditions.selectedPeriodBase = periodBase.conversionDate;
    }

    updateSummaryPeriodText() {
        if (this.conditions && this.conditions.fromDate && this.conditions.toDate) {
            const fromDate = this.momentService.getMomentDate(this.conditions.fromDate);
            const toDate = this.momentService.getMomentDate(this.conditions.toDate);
            const daysDiff = toDate.diff(fromDate, 'days') + 1;

            if (daysDiff === 1) {
                this.summaryPeriodText = 'Today';
            } else if (daysDiff === 7) {
                this.summaryPeriodText = 'Last 7 days';
            } else if (daysDiff === 14) {
                this.summaryPeriodText = 'Last 14 days';
            } else if (daysDiff === 30) {
                this.summaryPeriodText = 'Last 30 days';
            } else {
                this.summaryPeriodText = `Last ${daysDiff} days`;
            }
        } else {
            this.summaryPeriodText = 'Last 7 days';
        }
    }

    onShowReport() {
        if (this.isLoadingLargeReport) {
            const dialogConfig = {
                data: {
                    title: this.localizationService.localize(reportLeave.title),
                    description: this.localizationService.localize(reportLeave.description),
                    cancelText: this.localizationService.localize(cancel),
                    confirmText: this.localizationService.localize(reportLeave.leave),
                },
                width: '450px',
            };
            this.dialog.open(ConfirmDialogComponent, dialogConfig).afterClosed().subscribe(data => {
                if (data) {
                    this.showReport();
                }
            });
        } else {
            this.showReport();
        }
    }

    showReport() {
        this.isDefaultResult = false;
        this.updateSummaryPeriodText();
        if (this.conditions && this.conditions.invoiceNumber
            && this.conditions.selectedPeriodBase === periodBase.paidDate) {
            this.findDatePeriodsBy(this.conditions.invoiceNumber);
        } else {
            if (this.conditions && this.conditions.invoiceNumber !== '') {
                this.invoiceNumber = this.conditions.invoiceNumber;
                this.conditions.invoiceNumber = '';
            }
            this.reportService.triggerCampaignSummaryPage();
        }
        this.isShowCampaignSummary = true;
        this.isShowCampaignConversion = false;
        this.updateSelectedSelectors();

        try {
            this.store.dispatch(updateIsLoadedReport({ isLoadedReport: false }));
            this.store.dispatch(updateIsLoadingLargeReport({ isLoadingLargeReport: false }));
            setTimeout(() => {
                try {
                    this.store.dispatch(updateIsLoadingLargeReport({ isLoadingLargeReport: true }));
                } catch (error) {
                    console.warn('Failed to dispatch updateIsLoadingLargeReport:', error);
                }
            }, LARGE_REPORT_TIME_OUT);
        } catch (error) {
            console.warn('Failed to dispatch store actions:', error);
        }
    }

    updateSelectedSelectors() {
        this.selectedSelectors = [];
        if (this.conditions && this.conditions.selectedCampaignNames) {
            for (const campaignName of this.conditions.selectedCampaignNames) {
                this.selectedSelectors.push(new ItemGroup(campaignName, campaignName));
            }
        }
        if (this.conditions && this.conditions.selectedPeriodBase) {
            this.selectedSelectors.push(
                new ItemGroup(this.localizationService.localize(this.conditions.selectedPeriodBase), this.conditions.selectedPeriodBase),
            );
        }
        if (this.conditions && this.conditions.fromDate && this.conditions.toDate) {
            const formattedFromDate = this.datePipe.transform(this.conditions.fromDate, datePipeDateFormat);
            const formattedToDate = this.datePipe.transform(this.conditions.toDate, datePipeDateFormat);
            const period = `${formattedFromDate} - ${formattedToDate}`;
            this.selectedSelectors.push(new ItemGroup(period, period));
        }
        if (this.conditions && this.conditions.selectedPeriodBase !== periodBase.paidDate) {
            if (this.conditions.selectedConversionStatus) {
                this.selectedSelectors.push(
                    new ItemGroup(
                        this.localizationService.localize(this.conditions.selectedConversionStatus),
                        this.conditions.selectedConversionStatus,
                    ),
                );
            }
        }
        if (this.conditions && this.conditions.selectedPeriodBase === periodBase.paidDate) {
            if (this.conditions.invoiceNumber) {
                this.selectedSelectors.push(new ItemGroup(this.conditions.invoiceNumber, this.conditions.invoiceNumber));
            }
        }
    }

    changePendingStatusToAll() {
        if (this.conditions.selectedConversionStatus == conversionStatus.pending) {
            this.conditions.selectedConversionStatus = conversionStatus.all;
            this.selectedConversionStatus = new Item(conversionStatus.all, conversionStatus.all);
        }
    }

    changeConversionStatusSelector() {
        if (this.conditions.selectedPeriodBase == periodBase.conversionDate) {
            this.changeConversionStatusSelectorForConversionDate();
        } else if (this.conditions.selectedPeriodBase == periodBase.confirmationDate) {
            this.changeConversionStatusSelectorForConfirmationDate();
            this.changePendingStatusToAll();
        } else if (this.conditions.selectedPeriodBase == periodBase.paidDate) {
            this.changeConversionStatusSelectorForPaidDate();
            this.changeStatusToApproved();
            this.conditions.invoiceNumber = this.invoiceNumber;
        }
    }

    changeStatusToApproved() {
        this.conditions.selectedConversionStatus = conversionStatus.approved;
        this.selectedConversionStatus = new Item(conversionStatus.approved, conversionStatus.approved);
    }

    setRangePicker() {
        this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
    }

    setCurrency(): void {
        this.subscriptions.push(this.store.select(selectPublisherCurrency).subscribe({
            next: ( currency: string ) => {
                this.currencyCode = currency;
            },
            error: (error) => {
                console.warn('Failed to load publisher currency from store:', error);
            }
        }));
    }

    getInvoiceNumberAndPaymentDate() {
        this.route.params.subscribe(params => {
            this.conditions.invoiceNumber = params.invoiceNumber;
            this.paymentDate = params.paymentDate;
        });
    }
    findDatePeriodsBy(invoiceId: string): void {
        this.reportService.getDatePeriodsBy(invoiceId).subscribe(
            (datePeriods: any) => {
                this.conditions.fromDate = datePeriods.fromDate;
                this.conditions.toDate = datePeriods.toDate;
                this.setRangePicker();
                this.isLoading = false;
                this.isDisablePeriodAndCampaign = true;
                this.reportService.triggerCampaignSummaryPage();
            },
            error => {
                this.reportService.triggerCampaignSummaryPage();
                this.isLoading = false;
            });
    }

    findReportByInvoiceAndPeriods() {
        this.route.queryParams.subscribe(params => {
            if (params.invoiceId) {
                this.selectedDateType = this.dateTypes[2];
                this.conditions.selectedPeriodBase = this.dateTypes[2].name;
                this.conditions.invoiceNumber = params.invoiceId;
                this.setSelectedPeriodBaseToPaidDate();
                this.changeConversionStatusSelectorForPaidDate();
                this.changeStatusToApproved();
                this.findDatePeriodsBy(params.invoiceId);
            }
        });
    }

    setSelectedPeriodBaseToPaidDate(): void {
        this.conditions.selectedPeriodBase = periodBase.paidDate;
    }

    setRangePickerByPaymentDate() {
        this.conditions.fromDate = this.paymentDate;
        this.conditions.toDate = this.paymentDate;
    }

    findReportByInvoiceAndPaymentDate() {
        this.getInvoiceNumberAndPaymentDate();
        if (this.conditions.invoiceNumber && this.paymentDate) {
            this.setRangePickerByPaymentDate();
            this.setSelectedPeriodBaseToPaidDate();
            this.changeStatusToApproved();
            this.setRangePicker();
            this.showReport();
        }
    }

    loadCampaigns() {
        this.campaignService.listAffiliatedRejectedProhibitedCampaignsName(this.siteService.getCurrentSiteId()).subscribe(
            (campaigns: ItemGroup[]) => {
                this.campaignsForSelector = campaigns;
                this.route.params.subscribe(params => {
                    this.paramValue = params.target;
                    if (this.paramValue === 'referral') {
                        this.setSelectedReferralCampaign();
                    }
                });
            },
            error => {
                this.isFailed = true;
            }
        );
    }

    setSelectedReferralCampaign() {
        const defaultReferralCampaignId = 0;
        this.referralService.findReferralCampaignId().subscribe(
            (referralCampaignId) => {
                if (referralCampaignId != defaultReferralCampaignId) {
                    for (let i = 0; i < this.campaignsForSelector.length; i++) {
                        if (this.campaignsForSelector[i].value === referralCampaignId) {
                            this.selectedCampaign = this.campaignsForSelector[i];
                            this.conditions.selectedCampaignIds = this.itemValuesPipe.transform(this.selectedCampaigns, apiParamValueSeparator);
                            this.conditions.selectedCampaignNames = this.selectedCampaigns.map(campaign => campaign.name);
                        }
                    }
                }
            }
        );
    }

    downloadReport(): void {
        localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
        this.showDownloadConfirmationPopup(this.conditions);
    }

    downloadAllReport(): void {
        this.isLoading = true;
        this.reportService.requestConversionReportForAsyncExport(
          this.siteService.getCurrentSiteId(),
          this.conditions || new ConversionReportConditions(),
          this.zoneId,
          localStorage.getItem(localStorageName.locale),
        ).subscribe(
          success => {
              this.store.dispatch(updateIsLoadedReport({ isLoadedReport: false }));
              this.store.dispatch(updateIsLoadingLargeReport({ isLoadingLargeReport: false }));
              this.isLoading = false;
              this.alertService.showInfo(
                this.localizationService.localize(conversionLocalizationMessages.informationPopupTitle),
                this.localizationService.localize(conversionLocalizationMessages.informationPopupMessage),
              );
          },
          error => {
              this.isLoading = false;
          });
    }

    confirmDownloadProcess(isConfirmed: boolean) {
        this.isLoading = true;
        if (isConfirmed) {
            this.isShowDownloadConfirmationPopup = false;
            this.reportService.requestConversionReportForAsyncExport(this.siteService.getCurrentSiteId(), this.conditions,
                this.zoneId, localStorage.getItem(localStorageName.locale)).subscribe(
                success => {
                    this.isLoading = false;
                    this.setDownloadProcessInformationPopupConfiguration();
                },
                error => {
                    this.isLoading = false;
                });
        } else {
            this.isLoading = false;
            this.isShowDownloadConfirmationPopup = false;
        }
    }

    initConversionData() {
        this.isLoading = true;
        this.reportService.getConversionSummary(this.siteService.getCurrentSiteId()).subscribe(
            (conversionSummary: ConversionSummary) => {
                this.conversionSummary = conversionSummary;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            });
    }

    redirectTo($event: any) {
        this.campaignId = $event.campaignId;
        this.customerType = $event.customerType;
        this.isShowCampaignConversion = true;
        this.isShowCampaignSummary = false;
    }

    back($event: any) {
        this.isShowCampaignConversion = $event;
        this.isShowCampaignSummary = true;
    }

    onChangeSummaryCount($event: any) {
        this.totalConversionsCount = $event.totalConversionsCount;
        this.totalReward = $event.totalReward;
        this.campaignCount = $event.campaignCount;
    }

    getEmailCountryCode() {
        forkJoin([this.countryService.getPublisherCountryCode(), this.publisherAccountService.getEmail()]).subscribe({
            next: ([countryCode, email] ) => {
                this.emailCountryCode = new EmailCountryCode(email, countryCode);
            }
        });
    }

    onUpdateConditions(conditions: ConversionReportConditions) {
        const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
        this.conditions = conditions;
        if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
            this.resetConversionStatusSelector();
        }
        this.invoiceNumber = this.conditions.invoiceNumber;
        this.changeConversionStatusSelector();
        this.updateSummaryPeriodText();
    }

    resetConversionStatusSelector() {
        if ( this.conditions.selectedPeriodBase ==  periodBase.paidDate ) {
            this.conditions.selectedConversionStatus = null;
            this.selectedConversionStatus = null;
        } else {
            this.conditions.selectedConversionStatus = this.conversionStatus.all;
            this.selectedConversionStatus = new Item(this.conversionStatus.all);
        }
    }

    isEmptyData(event: boolean) {
        this.isNoData = event;
    }

    canDeactivate(): boolean {
        return true;
    }

    private disableScrollingForBody() {
        document.body.style.overflow = 'hidden';
    }

    private enableScrollingForBody() {
        document.body.style.overflow = '';
    }
}

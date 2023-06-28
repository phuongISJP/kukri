import { Component, OnInit } from '@angular/core';
import {
    CampaignSummary,
    ConversionProduct,
    ConversionReport,
    ConversionReportConditions,
    ConversionReportDetails,
    ConversionSummary,
    Email,
    Item,
    ItemGroup,
    PopupConfiguration
} from '../../../../shared/models';
import { ActivatedRoute, Router } from '@angular/router';
import {
    campaignPlaceHolder,
    conversionStatus,
    defaultPeriodForDailyReport,
    exportFileLocalizationNames,
    localStorageName,
    periodBase,
    periodExportLocalizationNames,
    ResponseStatusCodes,
    supportPage,
    apiParamValueSeparator,
    pageSizes
} from '../../../../shared/constants';
import {
    AuthService,
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReferralService,
    ReportService,
    SiteService
} from '../../../../shared/services';
import { DateBasedReportComponent } from '../date-based-report.component';
import { MatDialog } from '@angular/material';
import { ConversionDetailsComponent } from './conversion-details/conversion-details.component';
import { ItemValuesPipe } from 'src/app/shared';

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";

@Component({
    templateUrl: 'conversion-report.component.html',
    styleUrls: ['./conversion-report.component.css']
})

export class ConversionReportComponent extends DateBasedReportComponent implements OnInit {

    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionSummary: ConversionSummary;
    selectedConversionIndex: string = "";
    totalConversionsCount: number = 0;
    indexPrefix: string = 'indexPrefix';

    currencyCode: string = '';
    pickerRangeSwitch: boolean = false;
    refreshPickerRangeCharacter: string = ' ';
    paymentDate: string = '';
    paramValue: string = '';

    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup: boolean = false;
    emailToResend = new Email();
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
   
    isDefaultResult: boolean = true;

    campaignPlaceHolder = campaignPlaceHolder;
   
    readonly dateTypes: ItemGroup[] = [
        new ItemGroup(periodBase.conversionDate),
        new ItemGroup(periodBase.confirmationDate),
        new ItemGroup(periodBase.paidDate)
    ];
    selectedDateType: Item = this.dateTypes[0];

    campaignNames: Item[] = [];
    selectedCampaigns: ItemGroup[] = [];
   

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
        private dialog: MatDialog,
        private itemValuesPipe: ItemValuesPipe,
        private router: Router
    ) {
        super(creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService);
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
        this.initConversionStatus();
        this.checkAccountActivated();
        this.setEmail();
    }

    checkAccountActivated() {
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherAccountService.isAccountActivated().subscribe(
            (isAccountActivated: boolean) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if (this.isShowEmailVerificationPopup) {
                    this.setEmailVerificationPopupConfiguration();
                } else {
                    this.initConversionData();
                }
            }
        );
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = "Please confirm your email";
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = "Resend Activation Link";
        let message: { [key: string]: string } = {};
        message[localizationEmailVerificationSupportPageParameterName] = supportPage;
        this.localizationService.localizeWithParameters(localizationStringEmailVerificationMessage, message).subscribe(
            (localizedString: string) => {
                this.emailVerificationPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    resendActivationLinkEmail() {
        this.isLoading = true;
        this.authService.resendActivationLinkByEmail(this.emailToResend).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            },
            (error: Response) => {
                if (error.status == ResponseStatusCodes.notFound) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            }
        );
    }

    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore(defaultPeriodForDailyReport);
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new ConversionReportConditions(fromDate, toDate);
    }

    showReport() {
        this.isDefaultResult = false;
        this.reportService.condition$.next(this.conditions);
        console.log("click sjow report");
        this.router.navigate(['/dashboard/sites/reports/conversion/campaign-summary']);
    }

    redirectConversionPage(campaignConversionSummary: CampaignSummary) {
        this.isLoading = true;
        this.reportService.getConversionReportDetails(this.siteService.getCurrentSiteId(),
            this.conditions, this.zoneId, campaignConversionSummary.campaignId,
            null).subscribe((conversionReportDetails: ConversionReport[]) => {
                campaignConversionSummary.conversionReports = conversionReportDetails;
                this.isLoading = false;
            })
    }

    

    changePendingStatusToAll() {
        if (this.conditions.selectedConversionStatus == conversionStatus.pending) {
            this.conditions.selectedConversionStatus = conversionStatus.all;
            this.selectedConversionStatus = new Item(conversionStatus.all);
        }
    }

    changeConversionStatusSelector() {
        this.conditions.invoiceNumber = '';
        if (this.conditions.selectedPeriodBase == periodBase.conversionDate) {
            this.changeConversionStatusSelectorForConversionDate();
        } else if (this.conditions.selectedPeriodBase == periodBase.confirmationDate) {
            this.changeConversionStatusSelectorForConfirmationDate();
            this.changePendingStatusToAll();
        } else if (this.conditions.selectedPeriodBase == periodBase.paidDate) {
            this.changeConversionStatusSelectorForPaidDate();
            this.changeStatusToApproved();
        }
    }

    changeStatusToApproved() {
        this.conditions.selectedConversionStatus = conversionStatus.approved;
        this.selectedConversionStatus = new Item(conversionStatus.approved);
    }

    setRangePicker() {
        this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
    }

    onDateRangeSelected(momentRange: any) {
        this.conditions.fromDate = this.momentService.formatDate(momentRange.start);
        this.conditions.toDate = this.momentService.formatDate(momentRange.end);
        this.setRangePicker();
    }

    /**
     * Background: When mixing date and month picker in the same Directory, sometimes it will not display the range as we expected.
     * So we need to change the picker range value a little bit every time we touch the date time picker.
     * that make Directory will display the correct range.
     */
    refreshPickerRangeValue() {
        this.dateRangePicker.range = this.dateRangePicker.range.replace('-', '~').trim();
        if (this.pickerRangeSwitch) {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter + this.refreshPickerRangeCharacter;
        } else {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter;
        }
        this.pickerRangeSwitch = !this.pickerRangeSwitch;
    }

  
    setCurrency() {
        this.publisherAccountService.getCurrency().subscribe(
            (currency: string) => {
                this.currencyCode = currency;
            }
        );
    }

  


    getInvoiceNumberAndPaymentDate() {
        this.route.params.subscribe(params => {
            this.conditions.invoiceNumber = params['invoiceNumber'];
            this.paymentDate = params['paymentDate'];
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
        this.campaignService.listAffiliatedCampaignsName(this.siteService.getCurrentSiteId()).subscribe(
            (campaigns: ItemGroup[]) => {
                this.campaignsForSelector = campaigns;
                this.route.params.subscribe(params => {
                    this.paramValue = params['target'];
                    if (this.paramValue === "referral") {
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

    setEmail() {
        this.publisherAccountService.getEmail().subscribe(
            (email: string) => {
                this.emailToResend.email = email;
            },
            error => {
            }
        );
    }

    onCampaignNameChanged(selectedCampaigns: ItemGroup[]) {
        this.selectedCampaigns = selectedCampaigns;
        this.conditions.selectedCampaignIds = this.itemValuesPipe.transform(this.selectedCampaigns, apiParamValueSeparator);
        this.conditions.selectedCampaignNames = selectedCampaigns.map(campaign => campaign.name);
    }

    onDateTypeChanged(selectedDateType: Item) {
        this.selectedDateType = selectedDateType;
        this.conditions.selectedPeriodBase = selectedDateType.name;
        this.changeConversionStatusSelector();
    }

    onStatusChanged(selectedStatus: Item) {
        this.selectedConversionStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
    }


    showConversionDetails(campaignName: string, conversionReport: ConversionReport) {
        this.reportService.getConversionProducts(conversionReport.verificationId, conversionReport.status, conversionReport.confirmationTime, this.zoneId).subscribe((conversionProducts: ConversionProduct[]) => {
            this.dialog.open(ConversionDetailsComponent, {
                data: {
                    campaignName: campaignName,
                    transactionId: conversionReport.verificationId,
                    conversionProducts: conversionProducts
                }
            });
        })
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
}

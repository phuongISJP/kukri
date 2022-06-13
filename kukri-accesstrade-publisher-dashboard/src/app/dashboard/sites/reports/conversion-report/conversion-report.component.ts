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
    exportConversionHeaderKeys,
    exportFileLocalizationNames,
    fixedExportConversionPostbacHeaderLabels,
    fixedExportConversionPostbackHeaders,
    fixedExportHeaderLabels,
    fixedExportHeaders,
    localStorageName,
    periodBase,
    periodExportLocalizationNames,
    ResponseStatusCodes,
    supportPage,
    apiParamValueSeparator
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
import { forkJoin } from 'rxjs';
import { ItemValuesPipe } from 'src/app/shared';

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationResendActivationPageParameterName: string = "resendActivationPage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";

@Component({
    templateUrl: 'conversion-report.component.html',
    styleUrls: ['./conversion-report.component.css']
})

export class ConversionReportComponent extends DateBasedReportComponent implements OnInit {
    conversionCampaignSummaries: CampaignSummary[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionSummary: ConversionSummary;
    selectedConversionIndex: string = "";
    currentPageSize: number = 2;
    currentPage: number = 1;
    currentPageData: CampaignSummary[];
    totalConversionsCount: number = 0;
    firstText: string = 'First';
    lastText: string = 'Last';
    indexPrefix: string = 'indexPrefix';
    totalReward: number = 0;
    currencyCode: string = '';
    pickerRangeSwitch: boolean = false;
    refreshPickerRangeCharacter: string = ' ';
    paymentDate: string = '';
    paramValue: string = '';
    isPostbackEnabled: boolean = false;
    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup: boolean = false;
    emailToResend = new Email();
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    showFrom: number = 1;
    showTo: number = 2;
    isDefaultResult: boolean = true;
    allItemsCount: number;
    campaignPlaceHolder = campaignPlaceHolder;
    readonly dateTypes: ItemGroup[] = [
        new ItemGroup(periodBase.conversionDate),
        new ItemGroup(periodBase.confirmationDate),
        new ItemGroup(periodBase.paidDate)
    ];
    selectedDateType: Item = this.dateTypes[0];

    campaignNames: Item[] = [];
    selectedCampaigns: ItemGroup[] = [];
    selectedStatus: Item =  new Item(this.conversionStatus.all);

    readonly pageSizes: ItemGroup[] = [
        new ItemGroup('2', 2),
        new ItemGroup('5', 5),
        new ItemGroup('10', 10),
        new ItemGroup('50', 50),
        new ItemGroup('100', 100)
    ];
    selectedPageSize: ItemGroup = this.pageSizes[0];
    allComplete: boolean = false;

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
        private itemValuesPipe: ItemValuesPipe
    ) {
        super(creativeService, siteService, campaignService, dateRangePickerService, momentService, googleChartsService, reportService, localizationService, fileService, countryService, publisherAccountService);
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
        this.isLoading = true;
        this.isFailed = false;
        this.isDefaultResult = false;
        this.setPage(1);
    }

    toggleConversion(campaignConversionSummary: CampaignSummary) {
        this.isLoading = true;
        if (campaignConversionSummary.expanded == false) {
            this.conversionCampaignSummaries.forEach(conversion => conversion.expanded = false);
        }
        campaignConversionSummary.expanded = !campaignConversionSummary.expanded;
        this.reportService.getConversionReportDetails(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, campaignConversionSummary.campaignId).subscribe((conversionReportDetails: ConversionReport[]) => {
            campaignConversionSummary.conversionReports = conversionReportDetails;
            this.isLoading = false;
        })
    }

    exportConversionReportDataToCSV() {
        let conversionCampaignIdsSelected = this.conversionCampaignSummaries.filter(campaignSummary => campaignSummary.completed).map(campaignSummary => campaignSummary.campaignId);
        const data = this.reportService.exportConversionReportData(this.siteService.getCurrentSiteId(), this.conditions, conversionCampaignIdsSelected.join(apiParamValueSeparator), this.zoneId, localStorage.getItem(localStorageName.locale))
        // const dataWithFlattenedParameters: Object[] = this.flattenParametersOf(this.conversionCampaignSummaries);
        // const flattenData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport(dataWithFlattenedParameters, exportConversionHeaderKeys[exportConversionHeaderKeys.products]);
        // const [exportHeaders, exportHeaderLabels] = this.addAllParametersNameToHeader(this.conversionCampaignSummaries);
        // const dataForExport: { [index: number]: Object } = this.addHeadersToExportData(flattenData, exportHeaders, exportHeaderLabels);

        // const localizationParameters: { [key: string]: string } = {};
        // localizationParameters[periodExportLocalizationNames.periodFrom] = this.conditions.fromDate;
        // localizationParameters[periodExportLocalizationNames.periodTo] = this.conditions.toDate;

        // this.localizationService.localizeWithParameters(exportFileLocalizationNames.conversionReport, localizationParameters).subscribe(
        //     fileName => {
        //         this.fileService.downloadCSVFile(dataForExport, fileName);
        //     });
    }

    flattenParametersOf(conversionReportWithFlattenedParameters: CampaignSummary[]): Object[] {
        return conversionReportWithFlattenedParameters.map(conversionReportItem => {
            const flattenedConversionReportItem: Object = Object();
            Object.keys(conversionReportItem).forEach(key => {
                const conversionReportItemAttribute = conversionReportItem[key];
                if (conversionReportItemAttribute instanceof Object) {
                    Object.keys(conversionReportItemAttribute).forEach(attributeKey => {
                        const attributeValue = conversionReportItemAttribute[attributeKey];
                        if (attributeValue.name) {
                            flattenedConversionReportItem[attributeValue.name] = attributeValue.value ? attributeValue.value : '-empty-parameter-';
                        } else {
                            flattenedConversionReportItem[key] = conversionReportItemAttribute;
                        }
                    });
                } else {
                    flattenedConversionReportItem[key] = conversionReportItemAttribute;
                }
            });
            return flattenedConversionReportItem;
        });
    }

    addHeadersToExportData(flattenedData: { [index: number]: Object }, exportHeaders: { [key: string]: string }, exportHeaderLabels: string[]): Object[] {
        const exportData = Object.keys(flattenedData).map(index => {
            const item = flattenedData[index];
            return exportHeaderLabels.map(label => {
                const key = exportHeaders[label];
                let value = item[key];
                if (!value && key === exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice]) {
                    value = item[exportConversionHeaderKeys[exportConversionHeaderKeys.transactionAmount]];
                }
                return value != null ? value : ' -- ';
            })
        });
        const localizedExportHeaderLabels = exportHeaderLabels.map(label => this.localizationService.localize(label));
        return [].concat([localizedExportHeaderLabels]).concat(exportData);
    }

    // addAllParametersNameToHeader(campaignSummaries: CampaignSummary[]): any[] {
    //     let exportHeaders;
    //     let exportHeaderLabels;
    //     if (this.isPostbackEnabled) {
    //         exportHeaders = Object.assign({}, fixedExportConversionPostbackHeaders);
    //         exportHeaderLabels = [].concat(fixedExportConversionPostbacHeaderLabels);
    //     } else {
    //         exportHeaders = Object.assign({}, fixedExportHeaders);
    //         exportHeaderLabels = [].concat(fixedExportHeaderLabels);
    //     }
    //     campaignSummaries.forEach(r => r.parameters.forEach(p => {
    //         const parameterName = p.name;
    //         if (!exportHeaders[parameterName]) {
    //             exportHeaderLabels.push(parameterName);
    //             exportHeaders[parameterName] = parameterName;
    //         }
    //     }));
    //     return [exportHeaders, exportHeaderLabels];
    // }

    changePendingStatusToAll() {
        if (this.conditions.selectedConversionStatus == conversionStatus.pending) {
            this.conditions.selectedConversionStatus = conversionStatus.all;
            this.selectedConversionStatus = new Item(conversionStatus.all);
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

    setTablePageSize(size: number): void {
        this.currentPageSize = size;
        this.setPage(1);
    }

    setPage(pageNo: number): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };

    setCurrentPageData() {
        this.reportService.getConversionCampaignSummaryReport(this.siteService.getCurrentSiteId(), this.conditions, this.zoneId, this.currentPage, this.currentPageSize).subscribe(
            (conversionReportDetails: ConversionReportDetails) => {
                localStorage.setItem(localStorageName.conversionReport, JSON.stringify(this.conditions));
                this.conversionCampaignSummaries = conversionReportDetails.campaignSummaries;
                this.currentPageData = this.conversionCampaignSummaries;
                this.totalReward = conversionReportDetails.totalReward;
                this.totalConversionsCount = conversionReportDetails.conversionCount;
                this.allItemsCount = conversionReportDetails.campaignCount;
                this.isPostbackEnabled = conversionReportDetails.isPostbackEnabled;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    setCurrency() {
        this.publisherAccountService.getCurrency().subscribe(
            (currency: string) => {
                this.currencyCode = currency;
            }
        );
    }

    pageChanged(event: any): void {
        this.setPage(event.currentPage);
        let pageSize = this.selectedPageSize.value as number;
        this.showFrom = (this.currentPage - 1) * pageSize + 1;
        this.showTo = this.showFrom + pageSize - 1;
    };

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
                            this.conditions.selectedCampaignIds = this.itemValuesPipe.transform( this.selectedCampaigns, apiParamValueSeparator);
                            this.conditions.selectedCampaignName = this.selectedCampaign.name;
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
            }
        );
    }

    onCampaignNameChanged(selectedCampaigns: ItemGroup[]) {
        this.selectedCampaigns = selectedCampaigns;
        this.conditions.selectedCampaignIds = this.itemValuesPipe.transform(this.selectedCampaigns, apiParamValueSeparator);
    }

    onDateTypeChanged(selectedDateType: Item) {
        this.selectedDateType = selectedDateType;
        this.conditions.selectedPeriodBase = selectedDateType.name;
    }

    onStatusChanged(selectedStatus: Item) {
        this.selectedStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
    }

    onPageSizeChanged(selectedPageSize: ItemGroup) {
        this.selectedPageSize = selectedPageSize;
        let pageSize = this.selectedPageSize.value as number;
        this.setTablePageSize(pageSize);
        this.showFrom = (this.currentPage - 1) * pageSize + 1;
        this.showTo = this.showFrom + pageSize - 1;
    }

    someComplete() {
        if (this.conversionCampaignSummaries == null) {
            return false;
        }

        return (
            this.conversionCampaignSummaries.filter((t) => t.completed).length > 0 && !this.allComplete
        );
    }

    setAll(completed: boolean) {
        this.allComplete = completed;
        if (this.conversionCampaignSummaries == null) {
            return;
        }
        this.conversionCampaignSummaries.forEach((t) => t.completed = completed);
    }

    updateAllComplete() {
        this.allComplete = this.conversionCampaignSummaries != null && this.conversionCampaignSummaries.every((t) => t.completed);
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

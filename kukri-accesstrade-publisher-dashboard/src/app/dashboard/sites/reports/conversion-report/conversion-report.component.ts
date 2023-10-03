import {Component, OnInit} from '@angular/core';
import {
    apiParamValueSeparator,
    AuthService,
    campaignPlaceHolder,
    CampaignService,
    ConversionReportConditions,
    conversionStatus,
    ConversionSummary,
    countryCodes,
    countryNames,
    CountryService,
    CreativeService,
    DateRangePickerService,
    defaultPeriodForDailyReport,
    Email,
    FileService,
    GoogleChartsService,
    Item,
    ItemGroup,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    MomentService,
    periodBase,
    PopupConfiguration,
    PublisherAccountService,
    ReferralService,
    ReportService,
    ResponseStatusCodes,
    SiteService,
    supportPage
} from '../../../../shared';
import {ActivatedRoute} from '@angular/router';
import {DateBasedReportComponent} from '../date-based-report.component';
import {ItemValuesPipe} from 'src/app/shared';

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";

@Component({
    templateUrl: 'conversion-report.component.html',
    styleUrls: ['./conversion-report.component.css'],
})

export class ConversionReportComponent extends DateBasedReportComponent implements OnInit {

    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionSummary: ConversionSummary;
    selectedConversionIndex: string = "";
    totalConversionsCount: number = 0;
    totalReward: number = 0;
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
   
    campaignPlaceHolder = campaignPlaceHolder;
    campaignId: number;
    customerType: string;
    isShowCampaignSummary: boolean= true;
    isShowCampaignConversion: boolean = false;
    isDisablePeriodAndCampaign: boolean = false;
    readonly dateTypes: ItemGroup[] = [
        new ItemGroup(periodBase.conversionDate),
        new ItemGroup(periodBase.confirmationDate),
        new ItemGroup(periodBase.paidDate)
    ];
    selectedDateType: Item = this.dateTypes[0];

    campaignNames: Item[] = [];
    selectedCampaigns: ItemGroup[] = [];
    isDefaultResult = true;
    invoiceNumber = '';
    selectedCountry: Item = new Item();
    countries: ItemGroup[] = [
        new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
        new ItemGroup(countryNames.singapore, countryCodes.singapore),
        new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    ];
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
        this.findReportByInvoiceAndPeriods();
        this.initConversionStatus();
        this.checkAccountActivated();
        this.setEmail();
        this.invoiceNumber = this.conditions.invoiceNumber;
        this.getCountryCode();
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
        if (!this.selectedCountry.value) return;
        this.authService.resendActivationLinkByEmail(this.emailToResend, this.selectedCountry.value).subscribe(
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
        if (this.conditions.invoiceNumber
            && this.conditions.selectedPeriodBase === periodBase.paidDate) {
            this.findDatePeriodsBy(this.conditions.invoiceNumber);
        } else {
            if (this.conditions.invoiceNumber !== '') {
                this.invoiceNumber = this.conditions.invoiceNumber;
                this.conditions.invoiceNumber = '';
            }
            this.reportService.triggerCampaignSummaryPage();
        }
        this.isShowCampaignSummary = true;
        this.isShowCampaignConversion = false;
    }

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
            this.conditions.invoiceNumber = this.invoiceNumber;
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
        this.isDisablePeriodAndCampaign = false;
        this.changeConversionStatusSelector();
    }

    onStatusChanged(selectedStatus: Item) {
        this.selectedConversionStatus = selectedStatus;
        this.conditions.selectedConversionStatus = selectedStatus.name;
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

    back($event: any){
        this.isShowCampaignConversion = $event;
        this.isShowCampaignSummary = true;
    }

    onChangeSummaryCount($event: any){
        this.totalConversionsCount = $event.totalConversionsCount;
        this.totalReward = $event.totalReward;
    }

    onInvoiceChanged($event: any): void {
        this.invoiceNumber = $event.target.value;
        if (!$event.target.value) {
            this.isDisablePeriodAndCampaign = false;
        }
    }

    getCountryCode() {
        this.isLoading = true;
        this.countryService.getPublisherCountryCode().subscribe({
            next: ( countryCode: string ) => {
                this.selectedCountry = new Item(countryCode, countryCode);
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }
}

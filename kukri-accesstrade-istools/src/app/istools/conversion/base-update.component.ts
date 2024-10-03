import {forkJoin, Observable} from "rxjs";
import {env} from "../../../environments/environment";
import * as moment from 'moment';
import {
    calculationType,
    campaignElementId,
    CampaignService,
    ClosureTargetMonth,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions, conversionStatus, conversionStatusNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    Country,
    CountryService,
    dateMediumFormat,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    hasCampaignChildren,
    Item,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    Permissions,
    PermissionService,
    PopupConfiguration,
    StaffAccountService,
    statuses,
} from '../../shared';

export class BaseUpdateComponent {
    campaignElementId: string = campaignElementId;
    dateMediumFormat: string = dateMediumFormat;
    hasCampaignChildren: boolean = hasCampaignChildren;
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    hasPermissionOfActionApproveCsv: boolean = false;
    hasPermissionOfApprovedToPendingOrRejected: boolean = false;
    hasPermissionOfRejectedToPendingOrApproved: boolean = false;
    hasPermissionOfPendingToApprovedOrRejected: boolean = false;

    campaignsForSelector: Item[] = [];
    closedMonths: ClosureTargetMonth[] = [];
    countries: Country[] = [];
    selectedCountry: Country;
    selectedCampaign: Item = null;
    selectedCampaignNames: Item[] = [];
    invoiceCount: number = 0;
    files: File[] = [];
    page: number = 1;
    pageSize: number = 10;
    totalItems: number = 1110;
    firstText: string = 'First';
    lastText: string = 'Last';
    fromItem: number = 1;
    toItem: number = 10;

    conditions: any = {};
    isLoading: boolean;
    isCampaignLoading: boolean;
    isFailed: boolean;
    lastDayOfClosedTargetMonth: string = "";
    selectedCountryCode: string = "";
    today: string = "";
    email: string = "";

    isShowEmailCheckPopup: boolean = false;
    isShowConfirmPopup: boolean = false;
    isShowFailPopup: boolean = false;
    isShowSuccessPopup: boolean = false;
    isShowInformationPopup: boolean = false;

    emailCheckPopupConfiguration = new PopupConfiguration();
    confirmPopupConfiguration = new PopupConfiguration();
    failPopupConfiguration = new PopupConfiguration();
    successPopupConfiguration = new PopupConfiguration();
    showInFormationPopupConfiguration = new PopupConfiguration();

    staffEmailUrl: string;
    localizationUpdateEmailMessage: string;
    localizationUpdateFailMessage: string;
    updateFailMessage: string;
    hasPermission: boolean;
    noPermissionMessage: 'You do not have permission to perform this action.'
    errorMessage: string;
    dateRangePicker: any;

    conversionStatuses: any[] = [
        {
            value: conversionStatus.pending,
            name: this.localizationService.localize(conversionStatusNames.PENDING)
        },
        {
            value: conversionStatus.approved,
            name: this.localizationService.localize(conversionStatusNames.APPROVED)
        },
    ];

    statuses: any[] = [
        {
            value: statuses.ACTIVE,
            name: this.localizationService.localize(statuses.ACTIVE_LABEL)
        },
        {
            value: statuses.DEACTIVE,
            name: this.localizationService.localize(statuses.DEACTIVE_LABEL)
        }
    ];
    calculationTypes: any[] = [
        {
            value: calculationType.NUMBER_OF_CONVERSIONS,
            name: this.localizationService.localize(calculationType.NUMBER_OF_CONVERSIONS_LABEL)
        },
        {
            value: calculationType.TOTAL_COMMISSION,
            name: this.localizationService.localize(calculationType.TOTAL_COMMISSION_LABEL)
        },
        {
            value: calculationType.PUBLISHER_COMMISSION,
            name: this.localizationService.localize(calculationType.PUBLISHER_COMMISSION_LABEL)
        },
    ];

    constructor(protected campaignService: CampaignService,
                protected countryService: CountryService,
                protected momentService: MomentService,
                protected monthlyClosureService: MonthlyClosureService,
                protected permissionService: PermissionService,
                protected localizationService: LocalizationService,
                protected staffAccountService: StaffAccountService,
                protected dateRangePickerService: DateRangePickerService,
    ) {
    }

    init(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        const loadClosingMonthIndex: number = 2;
        forkJoin([this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode(), this.monthlyClosureService.getClosedMonths()])
            .subscribe(
                (responseData: any[]) => {
                    this.countries = responseData[countriesIndex];
                    this.selectedCountryCode = responseData[countryCodeIndex];
                    this.closedMonths = responseData[loadClosingMonthIndex];
                    this.setLastDayOfClosedMonthBySelectedCountry();
                    this.loadCampaigns();
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            )
    }

    hasMassActionApproveCsvShowPermission() {
        this.permissionService.hasPermission(Permissions.confirmedDateUpdateCsv).subscribe((hasPermission) => {
            this.hasPermissionOfActionApproveCsv = hasPermission;
        });
    }

    hasAccess(permissionName: string, errorMessage: string) {
        this.permissionService.hasPermission(permissionName).subscribe(
            res => {
                if (res) {
                    this.hasPermission = true;
                } else {
                    this.errorMessage = errorMessage;
                }
            },
            error => {
                this.errorMessage = error.error.errorMessage;
            }
        );
    }

    setLastDayOfClosedMonth(): void {
        this.monthlyClosureService.getClosedMonths().subscribe(
            (closedMonth: ClosureTargetMonth[]) => {
                this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate(closedMonth[0].targetMonth);
            },
            error => {
                this.isFailed = true;
            });
    }

    setLastDayOfClosedMonthBySelectedCountry(): void {
        const closedTargetMonth = this.closedMonths.filter(entry => entry.countryCode
            === this.selectedCountryCode);
        this.lastDayOfClosedTargetMonth = this.momentService.getEndDateOfMonthByGivenDate(closedTargetMonth[0].targetMonth);
    }

    loadCampaigns(): void {
        this.isCampaignLoading = true;
        this.campaignService.getCampaigns('', this.selectedCountryCode)
            .subscribe(campaigns => {
                    this.campaignsForSelector = campaigns;
                    this.isCampaignLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isCampaignLoading = false;
                });
    }

    onCampaignChanged(selectedCampaign: Item): void {
        if (selectedCampaign) {
            this.selectedCampaign = selectedCampaign;
            this.conditions.selectedCampaignId = Number(selectedCampaign.value);
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.selectedCampaign = null;
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
    }

    onCountryChanged(): void {
        this.selectedCampaign = null;
        this.setLastDayOfClosedMonthBySelectedCountry();
        this.loadCampaigns();
    }

    onUploadFile(event) {
        this.invoiceCount = 0;
        this.files = event.target.files;
        if (this.files.length > 0) {
            let fileReader: FileReader = new FileReader();
            fileReader.onloadend = (e) => {
                const csvContents = fileReader.result.toString().split('\n');
                for (let i = 1; i < csvContents.length; i++) {
                    if (csvContents[i] && csvContents[i].trim().length > 0) {
                        this.invoiceCount++;
                    }
                }
            };
            fileReader.readAsText(this.files[0]);
        }
    }

    setFailPopupConfiguration(error: any) {
        this.failPopupConfiguration.title = conversionPopupTitleOptions.requestFailedTitle;
        this.failPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.failPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.failPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.failPopupConfiguration.message = this.updateFailMessage;
        const message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.error.errorMessage;
        return this.localizationService.localizeWithParameters(this.localizationUpdateFailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowFailPopup = true;
                this.failPopupConfiguration.message = localizedString;
            }
        );
    }

    setConfirmPopupConfiguration(message: Observable<string>) {
        this.confirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.confirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.confirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        this.confirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        message.subscribe(
            (localizedString: string) => {
                this.isShowConfirmPopup = true;
                this.confirmPopupConfiguration.message = localizedString;
            }
        );
    }

    setEmailCheckPopupConfigurationBase() {
        this.emailCheckPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[conversionUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + this.staffEmailUrl;
        return this.localizationService.localizeWithParameters(this.localizationUpdateEmailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.message = localizedString;
            }
        );
    }

    setSuccessPopupConfiguration(updateSuccessMessage: string) {
        this.successPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.successPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.successPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.successPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.successPopupConfiguration.message = updateSuccessMessage;
        this.isShowSuccessPopup = true;
    }

    confirmUpdateProcessBase<T>(isConfirmed: boolean, updateObservable: Observable<T>, failPopupConfigurationDoNext) {
        if (isConfirmed) {
            this.isShowConfirmPopup = false;
            updateObservable.subscribe(
                success => {
                    failPopupConfigurationDoNext();
                },
                (error: Response) => {
                    this.isFailed = true;
                    this.setFailPopupConfiguration(error);
                });
        } else {
            this.isShowConfirmPopup = false;
        }
    }

    updateBase(setConfirmPopupConfigurationDoNext) {
        this.staffAccountService.getEmail().subscribe(
            (email: string) => {
                if (email) {
                    this.email = email;
                    setConfirmPopupConfigurationDoNext();
                } else {
                    this.setEmailCheckPopupConfigurationBase();
                }
            },
            error => {
                this.isFailed = true;
            });
    }

    formatIds(): void {
        this.conditions.ids = this.conditions.ids.split("\n").map(id => id.trim()).filter(id => id).join("\n");
    }

    convertToLongDateFormat(date: string): string {
        return this.momentService.formatDate(moment(date, moment.defaultFormat), this.momentService.longDateFormat);
    }

    formatBytes(bytes: number, decimals = 2): string {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    initDateRangePicker(fromDate: string, toDate: string, dailyReportMaxDays: number): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions(fromDate, toDate, dailyReportMaxDays);
    }

    onDateRangeSelected(momentRange: any): void {
        this.conditions.fromDate = this.momentService.formatDate(momentRange.start);
        this.conditions.toDate = this.momentService.formatDate(momentRange.end);
    }

    findZoneId(): string {
        return this.countries.filter( country => country.code === this.selectedCountryCode )[0].zoneId;
    }

    closeInformationPopup() {
        this.isShowInformationPopup = false;
    }

    setInFormationPopupConfiguration(title: string, message: string) {
        this.showInFormationPopupConfiguration.title = title;
        this.showInFormationPopupConfiguration.actionConfirmationButtonName =
            defaultPopupActionsButtonName.confirmation;
        this.showInFormationPopupConfiguration.actionConfirmationButtonClass =
            conversionPopupActionsButtonClass.xsW30;
        this.showInFormationPopupConfiguration.message = message;
        this.isShowInformationPopup = true;
    }
}

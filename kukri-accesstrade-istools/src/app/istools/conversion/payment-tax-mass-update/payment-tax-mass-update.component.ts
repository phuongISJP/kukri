import {Component, ElementRef, ViewChild} from '@angular/core';
import {BaseUpdateComponent} from '../base-update.component';
import {
    CampaignService,
    conversionPermissions,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    ConversionService,
    conversionUpdateConfirmParamNames,
    conversionUpdateMessages,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    paymentTaxLocalizationMessages,
    PaymentTaxMassUpdateConditions,
    Permissions,
    PermissionService,
    PopupConfiguration,
    StaffAccountService
} from '../../../shared';

@Component({
    selector: 'app-payment-tax-mass-update',
    templateUrl: './payment-tax-mass-update.component.html',
    styleUrls: [
        './payment-tax-mass-update.component.scss'
    ]
})

export class PaymentTaxMassUpdateComponent extends BaseUpdateComponent {
    @ViewChild('fileInput', {static: false}) uploadFileInput: ElementRef;
    email: string = '';
    isShowEmailCheckPopup: boolean = false;
    isShowConfirmPopup: boolean = false;
    isShowFailPopup: boolean = false;
    isShowSuccessPopup: boolean = false;
    hasPermission: boolean = false;
    isFail: boolean = false;
    errorMessage: string = '';
    conditions = new PaymentTaxMassUpdateConditions();
    emailCheckPopupConfiguration = new PopupConfiguration();
    confirmPopupConfiguration = new PopupConfiguration();
    failPopupConfiguration = new PopupConfiguration();
    successPopupConfiguration = new PopupConfiguration();

    constructor(protected campaignService: CampaignService,
                protected countryService: CountryService,
                protected momentService: MomentService,
                protected monthlyClosureService: MonthlyClosureService,
                protected permissionService: PermissionService,
                protected staffAccountService: StaffAccountService,
                private conversionService: ConversionService,
                protected localizationService: LocalizationService,
                protected dateRangePickerService: DateRangePickerService,
                ) {
        super(campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService, dateRangePickerService);
    }

    ngOnInit(): void {
        this.permissionService.hasPermission(Permissions.paymentTaxMassUpdatePermission).subscribe(
            res => {
                if (res) {
                    this.hasPermission = true;
                } else {
                    this.errorMessage = conversionPermissions.noPermissions;
                }
            },
            error => {
                this.errorMessage = error.error.errorMessage;
            }
        );
    };

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    };

    closeSuccessPopup() {
        this.isShowSuccessPopup = false;
    };

    confirmProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowConfirmPopup = false;
            this.conversionService.paymentTaxMassUpdate(this.conditions).subscribe(
                success => {
                    this.setSuccessPopupConfiguration();
                    this.uploadFileInput.nativeElement.value = '';
                },
                error => {
                    this.isFail = true;
                    this.uploadFileInput.nativeElement.value = '';
                    this.errorMessage = conversionPermissions.errorUploadTaxMass;
                    setTimeout(function() {
                        window.location.reload();
                    }, 2000);
                });
        } else {
            this.isShowConfirmPopup = false;
        }
    };

    paymentTaxRegister(): void {
        this.conditions.uploadedFile = this.files[0];
        this.staffAccountService.getEmail().subscribe(
            (email: string) => {
                if (email) {
                    this.email = email;
                    this.setConfirmPopupConfiguration();
                } else {
                    this.setEmailCheckPopupConfigurationBase();
                }
            },
            error => {
                this.isFailed = true;
            });
    };

    setSuccessPopupConfiguration() {
        this.successPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.successPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.successPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.successPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.successPopupConfiguration.messageWithInnerHtml = conversionUpdateMessages.registerSuccessMessage;
        this.isShowSuccessPopup = true;
    };

    setConfirmPopupConfiguration() {
        this.confirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.confirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.confirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        this.confirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.confirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: number | string } = {};
        message[conversionUpdateConfirmParamNames.email] = this.email;
        this.localizationService.localizeWithParameters(paymentTaxLocalizationMessages.paymentTaxMassConfirmMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowConfirmPopup = true;
                this.confirmPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }
}

import { Component } from '@angular/core';
import { BaseBonusComponent } from '../../base-bonus.component';
import {
    bonusLocalizationMessages,
    BonusService,
    bonusUpdateMessages,
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionUpdateConfirmParamNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    FileService,
    LocalizationService,
    MomentService,
    Permissions,
    PermissionService,
    RegisterFixedBonusCsvConditions,
    SingleUploadComponent,
    StaffAccountService,
    bonusPermissions
} from '../../../../shared';
import { env } from '../../../../../environments/environment';

@Component({
    selector: 'app-register-csv',
    templateUrl: './register-csv.component.html',
    styleUrls: ['./register-csv.component.scss']
})

export class RegisterCsvComponent extends BaseBonusComponent<RegisterFixedBonusCsvConditions> {
    conditions = new RegisterFixedBonusCsvConditions();
    isFailed: boolean = false;
    alertSwitch: boolean = false;
    errorMessages: string;
    files: File[] = [];
    singleUploadComponent: SingleUploadComponent;
    hasPermission: boolean = false;
    errorMessage: string = '';

    constructor(
        public bonusService: BonusService,
        public fileService: FileService,
        public countryService: CountryService,
        public localizationService: LocalizationService,
        public momentService: MomentService,
        public permissionService: PermissionService,
        public staffAccountService: StaffAccountService,
        public dateRangePickerService: DateRangePickerService,
    ) {
        super(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService);
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.upsertBonus ).subscribe(
                res => {
                    if ( res ) {
                        this.hasPermission = true;
                    } else {
                        this.errorMessage = bonusPermissions.noPermission;
                    }
                },
                error => {
                    this.errorMessage = error.error.errorMessage;
                }
            );
    }

    onFileChange(event: File[]) {
        this.files = event;
        let count = 0;
        if (this.files.length > 0) {
            const fileReader: FileReader = new FileReader();
            fileReader.onloadend = (e) => {
                const csvContents = fileReader.result.toString().split('\n');
                csvContents.forEach((content) => {
                    if (content && content.trim().length > 0) {
                        this.bonusCount = count++;
                    }
                });
            };
            fileReader.readAsText(this.files[0]);
        }
    };

    confirmRegisterProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowRegisterConfirmPopup = false;
            this.bonusService.registerFixedBonus(this.conditions).subscribe(
                success => {
                    this.setRegisterSuccessPopupConfiguration();
                    this.files = [];
                },
                error => {
                    this.isFailed = true;
                    this.isShowRegisterFailPopup = true;
                    this.setRegisterFailPopupConfiguration(error);
                    this.files = [];
                },
            );
        } else {
            this.isShowRegisterConfirmPopup = false;
        }
    };

    handleRegister(): void {
        this.conditions.uploadedFile = this.files[0];
        this.staffAccountService.getEmail().subscribe(
            (email: string) => {
                if (email) {
                    this.email = email;
                    this.setRegisterConfirmPopupConfiguration();
                } else {
                    this.setEmailCheckPopupConfiguration();
                }
            },
            error => {
                this.isFailed = true;
            });
    };

    setRegisterConfirmPopupConfiguration() {
        this.registerConfirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.registerConfirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.registerConfirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        this.registerConfirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerConfirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: number | string } = {};
        message[conversionUpdateConfirmParamNames.email] = this.email;
        message[conversionUpdateConfirmParamNames.conversionCount] = this.bonusCount;
        this.localizationService.localizeWithParameters(bonusLocalizationMessages.registerFixedBonusConfirmMessageCsv, message).subscribe(
            (localizedString: string) => {
                this.isShowRegisterConfirmPopup = true;
                this.registerConfirmPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    };

    closeFailPopup() {
        this.isShowRegisterFailPopup = false;
    };

    closeSuccessPopup() {
        this.isShowRegisterSuccessPopup = false;
    };

    setEmailCheckPopupConfiguration() {
        this.emailCheckPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[conversionUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + conversionUpdateMessages.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters(conversionLocalizationMessages.updateEmailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setRegisterFailPopupConfiguration(error: any) {
        this.registerFailPopupConfiguration.title = conversionPopupTitleOptions.requestFailedTitle;
        this.registerFailPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.registerFailPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerFailPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.registerFailPopupConfiguration.messageWithInnerHtml = conversionUpdateMessages.updateFailMessage;
        const message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.error.errorMessage || error.statusText;
        this.localizationService.localizeWithParameters(conversionLocalizationMessages.updateFailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowRegisterFailPopup = true;
                this.registerFailPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    };

    setRegisterSuccessPopupConfiguration() {
        this.registerSuccessPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.registerSuccessPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.registerSuccessPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerSuccessPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.registerSuccessPopupConfiguration.messageWithInnerHtml = bonusUpdateMessages.registerSuccessMessage;
        this.isShowRegisterSuccessPopup = true;
    };

    onUploadFail(event: boolean) {
        this.isFailed = event;
        this.errorMessages = this.localizationService.localize(bonusLocalizationMessages.invalidFileFormat);
        this.alertSwitch = !this.alertSwitch;
    }
}

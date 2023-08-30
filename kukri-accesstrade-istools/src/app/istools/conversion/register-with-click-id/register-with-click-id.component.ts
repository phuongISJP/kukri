import { Component } from '@angular/core';
import * as moment from 'moment';
import {
    CampaignService,
    CountryService,
    LocalizationService,
    ConversionService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService, DateRangePickerService,
} from '../../../shared/services';
import {
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionUpdateConfirmParamNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    defaultPopupActionsButtonName,
} from '../../../shared/constants';
import {
    RegisterConversionWithClickIdConditions,
    PopupConfiguration
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { env } from "../../../../environments/environment";

@Component( {
    templateUrl: './register-with-click-id.component.html'
})

export class RegisterWithClickIdComponent extends BaseUpdateComponent {
    email: string = "";
    isShowEmailCheckPopup: boolean = false;
    isShowRegisterConfirmPopup: boolean = false;
    isShowRegisterFailPopup: boolean = false;
    isShowRegisterSuccessPopup: boolean = false;
    files: File[] = [];
    conversionCount: number = 0;

    conditions = new RegisterConversionWithClickIdConditions();
    emailCheckPopupConfiguration = new PopupConfiguration();
    registerConfirmPopupConfiguration = new PopupConfiguration();
    registerFailPopupConfiguration = new PopupConfiguration();
    registerSuccessPopupConfiguration = new PopupConfiguration();

    constructor( protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        private conversionService: ConversionService,
        protected localizationService: LocalizationService,
        protected dateRangePickerService: DateRangePickerService,
        ) {
        super( campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService, dateRangePickerService );
    }

    ngOnInit(): void {
        if ( this.isCountrySelectionEnabled ) {
            this.init();
        } else {
            this.setLastDayOfClosedMonth();
            this.loadCampaigns();
            this.selectedCountryCode = env.countryCode;
        }
        this.setTodayAsDefault();
        this.hasMassActionApproveCsvShowPermission();
    }

    confirmRegisterProcess( isConfirmed: boolean ) {
        if ( isConfirmed ) {
            this.isShowRegisterConfirmPopup = false;
            this.conversionService.registerConversionsWithClickId( this.conditions ).subscribe(
                success => {
                    this.setRegisterSuccessPopupConfiguration()
                },
                error => {
                    this.isFailed = true;
                    this.setRegisterFailPopupConfiguration( error );
                });
        } else {
            this.isShowRegisterConfirmPopup = false;
        }
    }

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    }

    closeFailPopup() {
        this.isShowRegisterFailPopup = false;
    }

    closeSuccessPopup() {
        this.isShowRegisterSuccessPopup = false;
    }

    convertToLongDateFormat( date: string ): string {
        return this.momentService.formatDate( moment( date, moment.defaultFormat ), this.momentService.longDateFormat );
    }

    register(): void {
        this.conditions.selectedCountryCode = this.selectedCountryCode;
        this.conditions.uploadedFile = this.files[0];
        this.staffAccountService.getEmail().subscribe(
            ( email: string ) => {
                if ( email ) {
                    this.email = email;
                    this.setRegisterConfirmPopupConfiguration();
                } else {
                    this.setEmailCheckPopupConfiguration();
                }
            },
            error => {
                this.isFailed = true;
            });
    }

    setTodayAsDefault(): void {
        this.today = this.momentService.getDateToday();
        this.conditions.selectedConfirmationDate = this.today;
    }

    setRegisterConfirmPopupConfiguration() {
        this.registerConfirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.registerConfirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.registerConfirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        this.registerConfirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerConfirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: number | string } = {};
        message[conversionUpdateConfirmParamNames.confirmationDate] = this.convertToLongDateFormat( this.conditions.selectedConfirmationDate );
        message[conversionUpdateConfirmParamNames.email] = this.email;
        message[conversionUpdateConfirmParamNames.conversionCount] = this.conversionCount;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.registerConfirmMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowRegisterConfirmPopup = true;
                this.registerConfirmPopupConfiguration.message = localizedString;
            }
        );
    }

    setEmailCheckPopupConfiguration() {
        this.emailCheckPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[conversionUpdateEmailParamNames.updateStaffEmailUrl] = env.istoolsUrl + conversionUpdateMessages.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.updateEmailMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.message = localizedString;
            }
        );
    }

    setRegisterFailPopupConfiguration( error: any ) {
        this.registerFailPopupConfiguration.title = conversionPopupTitleOptions.requestFailedTitle;
        this.registerFailPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.registerFailPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerFailPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.registerFailPopupConfiguration.message = conversionUpdateMessages.updateFailMessage;
        const message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.error.errorMessage;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.updateFailMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowRegisterFailPopup = true;
                this.registerFailPopupConfiguration.message = localizedString;
            }
        );
    }

    setRegisterSuccessPopupConfiguration() {
        this.registerSuccessPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.registerSuccessPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.registerSuccessPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.registerSuccessPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.registerSuccessPopupConfiguration.message = conversionUpdateMessages.registerSuccessMessage;
        this.isShowRegisterSuccessPopup = true;
    }

    private onFileChange( event ) {
        this.conversionCount = 0;
        this.files = event.target.files;
        if ( this.files.length > 0 ) {
            let fileReader: FileReader = new FileReader();
            fileReader.onloadend = ( e ) => {
                const csvContents = fileReader.result.toString().split( '\n' );
                for ( let i = 1; i < csvContents.length; i++ ) {
                    if ( csvContents[i] && csvContents[i].trim().length > 0 ) {
                        this.conversionCount++;
                    }
                }
            };
            fileReader.readAsText( this.files[0] );
        }
    }
}

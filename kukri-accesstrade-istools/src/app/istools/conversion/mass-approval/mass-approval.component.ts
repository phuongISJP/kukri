import { Component } from '@angular/core';
import * as moment from 'moment';
import {
    CountryService,
    CampaignService,
    MonthlyClosureService,
    MomentService,
    StaffAccountService,
    LocalizationService,
    ConversionService
} from '../../../shared/services';
import {
    conversionStatus,
    conversionIdType,
    defaultPopupActionsButtonName
} from '../../../shared/constants';
import {
    ConversionMassApprovalConditions,
    PopupConfiguration,
    conversionUpdateMessages,
    conversionPopupTitleOptions,
    conversionPopupActionsButtonName,
    conversionUpdateConfirmParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateEmailParamNames,
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { env } from "../../../../environments/environment";

@Component({
    templateUrl: './mass-approval.component.html'
})

export class MassApprovalComponent extends BaseUpdateComponent {
    conditions: ConversionMassApprovalConditions = new ConversionMassApprovalConditions();
    conversionStatus = conversionStatus;
    conversionIdType = conversionIdType;
    email: string = "";

    updateConfirmPopupConfiguration = new PopupConfiguration();
    emailCheckPopupConfiguration = new PopupConfiguration();
    updateSuccessPopupConfiguration = new PopupConfiguration();
    updateFailPopupConfiguration = new PopupConfiguration();
    isShowUpdateConfirmPopup: boolean = false;
    isShowEmailCheckPopup: boolean = false;
    isShowUpdateSuccessPopup: boolean = false;
    isShowUpdateFailPopup: boolean = false;

    constructor(protected countryService: CountryService,
        protected campaignService: CampaignService,
        protected monthlyClosureService: MonthlyClosureService,
        protected momentService: MomentService,
        protected staffAccountService: StaffAccountService,
        private localizationService: LocalizationService,
        private conversionService: ConversionService
    ) { super(countryService, campaignService, monthlyClosureService, momentService, staffAccountService); }

    ngOnInit(): void {
        if (this.isCountrySelectionEnabled) {
            this.getCountriesAndSetDefaultSelectedCountryCodeAndClosedMonths();
        } else {
            this.setLastDayOfClosedMonth();
            this.loadCampaigns(env.countryCode);
        }
        this.setTodayAsDefault();

    }

    confirmUpdateProcess(isConfirmed: boolean) {
        if (isConfirmed) {
            this.isShowUpdateConfirmPopup = false;
            this.conversionService.updateConversionStatus(this.conditions).subscribe(
                success => {
                    this.setUpdateSuccessPopupConfiguration();
                },
                (error: Response) => {
                    this.isFailed = true;
                    this.setUpdateFailPopupConfiguration(error);
                });
        } else {
            this.isShowUpdateConfirmPopup = false;
        }
    }

    closeEmailCheckPopup() {
        this.isShowEmailCheckPopup = false;
    }

    closeFailPopup() {
        this.isShowUpdateFailPopup = false;
    }

    closeSuccessPopup() {
        this.isShowUpdateSuccessPopup = false;
    }

    convertToLongDateFormat(date: string): string {
        return this.momentService.formatDate(moment(date, moment.defaultFormat), this.momentService.longDateFormat);
    }

    update() {
        this.staffAccountService.getLoginStaffEmail().subscribe(
            (email: string) => {
                if (email) {
                    this.email = email;
                    this.setUpdateConfirmPopupConfiguration();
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

    setUpdateConfirmPopupConfiguration() {
        this.updateConfirmPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.updateConfirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.updateConfirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        this.updateConfirmPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.updateConfirmPopupConfiguration.isActionConfirmationButtonLeft = false;
        let message: { [key: string]: string } = {};
        message[conversionUpdateConfirmParamNames.conversionStatus] = this.conditions.selectedConversionStatus;
        message[conversionUpdateConfirmParamNames.confirmationDate] = this.convertToLongDateFormat(this.conditions.selectedConfirmationDate);
        message[conversionUpdateConfirmParamNames.conversionIds] = this.conditions.ids;
        message[conversionUpdateConfirmParamNames.email] = this.email;
        this.localizationService.localizeWithParameters(conversionLocalizationMessages.updateConfirmMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowUpdateConfirmPopup = true;
                this.updateConfirmPopupConfiguration.message = localizedString;
                console.log(localizedString);
            }
        );
    }

    setEmailCheckPopupConfiguration() {
        this.emailCheckPopupConfiguration.title = conversionPopupTitleOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.emailCheckPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.emailCheckPopupConfiguration.isActionConfirmationButtonLeft = false;
        let message: { [key: string]: string } = {};
        message[conversionUpdateEmailParamNames.updateStaffEmailUrl] = env.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters(conversionLocalizationMessages.updateEmailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowEmailCheckPopup = true;
                this.emailCheckPopupConfiguration.message = localizedString;
            }
        );
    }

    setUpdateSuccessPopupConfiguration() {
        this.updateSuccessPopupConfiguration.title = conversionPopupTitleOptions.requestAcceptedTitle;
        this.updateSuccessPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.updateSuccessPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.updateSuccessPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.updateSuccessPopupConfiguration.message = conversionUpdateMessages.updateSuccessMessage;
        this.isShowUpdateSuccessPopup = true;
    }

    setUpdateFailPopupConfiguration(error: any) {
        this.updateFailPopupConfiguration.title = conversionPopupTitleOptions.requestFailedTitle;
        this.updateFailPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.updateFailPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.updateFailPopupConfiguration.isActionConfirmationButtonLeft = false;
        this.updateFailPopupConfiguration.message = conversionUpdateMessages.updateFailMessage;
        let message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.statusText;
        this.localizationService.localizeWithParameters(conversionLocalizationMessages.updateFailMessage, message).subscribe(
            (localizedString: string) => {
                this.isShowUpdateFailPopup = true;
                this.updateFailPopupConfiguration.message = localizedString;
            }
        );
    }

}

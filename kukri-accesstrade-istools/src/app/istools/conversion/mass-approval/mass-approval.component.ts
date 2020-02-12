import { Component } from '@angular/core';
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
    conversionPopupOptions,
    conversionPopupActionsButtonName,
    conversionUpdateConfirmParamNames
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { env } from "../../../../environments/environment";

const localizationEmailCheckUpdateEmailPageParameterName: string = "updateStaffEmailUrl";
const localizationStringUpdateEmailMessage: string = "updateEmailMessage";
const localizationStringUpdateConfirmMessage: string = "updateConfirmMessage";

@Component({
    templateUrl: './mass-approval.component.html'
})
export class MassApprovalComponent extends BaseUpdateComponent {
    conditions: ConversionMassApprovalConditions;
    conversionStatus = conversionStatus;
    conversionIdType = conversionIdType;
    today: string = "";

    updateConfirmPopupConfiguration: PopupConfiguration;
    emailCheckPopupConfiguration: PopupConfiguration;
    isShowUpdateConfirmPopupAllow: boolean = false;
    isShowEmailCheckPopupAllow: boolean = false;

    constructor(protected countryService: CountryService,
        protected campaignService: CampaignService,
        protected monthlyClosureService: MonthlyClosureService,
        protected momentService: MomentService,
        protected staffAccountService: StaffAccountService,
        private localizationService: LocalizationService,
        private conversionService: ConversionService
    ) { super(countryService, campaignService, monthlyClosureService, momentService, staffAccountService); }

    ngOnInit(): void {
        this.initConditions();
        this.getCountriesAndSetDefaultSelectedCountryCode();
        this.setTodayAsDefault();
        this.updateConfirmPopupConfiguration = new PopupConfiguration();
        this.emailCheckPopupConfiguration = new PopupConfiguration();

    }

    initConditions() {
        this.conditions = new ConversionMassApprovalConditions();
    }

    setTodayAsDefault(): void {
        this.today = this.momentService.getDateToday();
        this.conditions.selectedConfirmationDate = this.today;
    }

    onCountryChanged() {
        this.setLastDayOfClosedMonthOfSelectedCountry();
        this.loadCampaigns();
    }

    setUpdateConfirmPopupConfiguration() {
        this.isShowUpdateConfirmPopupAllow = true;
        this.updateConfirmPopupConfiguration.title = conversionPopupOptions.updateTitle;
        this.updateConfirmPopupConfiguration.actionConfirmationButtonName = conversionPopupActionsButtonName.confirmation;
        this.updateConfirmPopupConfiguration.actionCancellationButtonName = conversionPopupActionsButtonName.cancellation;
        let message: { [key: string]: string } = {};
        message[conversionUpdateConfirmParamNames.conversionStatus] = this.conditions.selectedConversionStatus;
        message[conversionUpdateConfirmParamNames.confirmationDate] = this.conditions.selectedConfirmationDate;
        message[conversionUpdateConfirmParamNames.conversionIds] = this.conditions.ids;
        message[conversionUpdateConfirmParamNames.email] = this.email;
        this.localizationService.localizeWithParameters(localizationStringUpdateConfirmMessage, message).subscribe(
            (localizedString: string) => {
                this.updateConfirmPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    setEmailCheckPopupConfiguration() {
        this.isShowEmailCheckPopupAllow = true;
        this.emailCheckPopupConfiguration.title = conversionPopupOptions.updateTitle;
        this.emailCheckPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        let message: { [key: string]: string } = {};
        message[localizationEmailCheckUpdateEmailPageParameterName] = env.updateStaffEmailUrl;
        this.localizationService.localizeWithParameters(localizationStringUpdateEmailMessage, message).subscribe(
            (localizedString: string) => {
                this.emailCheckPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    closeUpdateConfirmPopup() {
        this.isShowUpdateConfirmPopupAllow = false;
    }
    closeEmailCheckPopup() {
        this.isShowEmailCheckPopupAllow = false;
    }

    update() {
/*         this.getStaffEmail();
        console.log("email : ", this.email);
        if (this.email == "") {
            console.log("call setEmailCheckPopupConfiguration");
            this.setEmailCheckPopupConfiguration();
        } else {
            console.log("call setUpdateConfirmPopupConfiguration");
            this.setUpdateConfirmPopupConfiguration();
        } */
        this.updateConversionMassApproval();
    }

    updateConversionMassApproval() {
        this.conversionService.updateConversionStatus(this.conditions).subscribe(
            (updateResult: boolean) => {
                //this.updateResult = 
            },
            error => {
                this.isFailed = true;
            });
    }

}

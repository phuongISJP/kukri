import { Component } from '@angular/core';
import * as moment from 'moment';
import {
    CampaignService,
    CountryService,
    LocalizationService,
    MassApprovalService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService,
    DateRangePickerService
} from '../../../shared/services';
import {
    conversionStatus,
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionUpdateConfirmParamNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    defaultPopupActionsButtonName,
    updateIdType,
    conversionConfirmationTimeType
} from '../../../shared/constants';
import {
    ClosureTargetMonth,
    ConversionMassApprovalConditions,
    PopupConfiguration
} from '../../../shared/models';
import { BaseUpdateComponent } from '../base-update.component';
import { env } from "../../../../environments/environment";

@Component( {
    templateUrl: './mass-approval.component.html',
    styleUrls: [
        './mass-approval.component.css'
    ]
} )

export class MassApprovalComponent extends BaseUpdateComponent {
    readonly nextDateAvailable: number = -90;
    conversionStatus = conversionStatus;
    updateIdType = updateIdType;
    email: string = "";
    campaignValidation: any;
    isShowEmailCheckPopup: boolean = false;
    isShowUpdateConfirmPopup: boolean = false;
    isShowUpdateFailPopup: boolean = false;
    isShowUpdateSuccessPopup: boolean = false;
    dateRangePicker: any;
    customDate: any;
    conversionConfirmationTimeType: any = conversionConfirmationTimeType;

    conditions = new ConversionMassApprovalConditions();
    emailCheckPopupConfiguration = new PopupConfiguration();
    updateConfirmPopupConfiguration = new PopupConfiguration();
    updateFailPopupConfiguration = new PopupConfiguration();
    updateSuccessPopupConfiguration = new PopupConfiguration();

    constructor( protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected momentService: MomentService,
        protected monthlyClosureService: MonthlyClosureService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        private massApprovalService: MassApprovalService,
        protected localizationService: LocalizationService,
        protected dateRangePickerService: DateRangePickerService
    ) { super( campaignService, countryService, momentService, monthlyClosureService, permissionService, localizationService, staffAccountService ); }

    ngOnInit(): void {
        if ( this.isCountrySelectionEnabled ) {
            this.init();
        } else {
            this.setLastDayOfClosedMonth();
            this.loadCampaigns();
        }
        this.setTodayAsDefault();
        this.hasMassActionApproveCsvShowPermisson();
        this.setDateRangePicker();
    }

    confirmUpdateProcess( isConfirmed: boolean ) {
        if ( isConfirmed ) {
            this.isShowUpdateConfirmPopup = false;
            this.massApprovalService.updateConversionStatus( this.conditions ).subscribe(
                success => {
                    this.setUpdateSuccessPopupConfiguration();
                },
                ( error: Response ) => {
                    this.isFailed = true;
                    this.setUpdateFailPopupConfiguration( error );
                } );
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
        this.selectedCampaign = null;
        this.conditions.selectedCampaignId = null;
        this.conditions.selectedCampaignName = null;
        this.conditions.ids = '';
        this.isShowUpdateSuccessPopup = false;
    }

    convertToLongDateFormat( date: string ): string {
        return this.momentService.formatDate( moment( date, moment.defaultFormat ), this.momentService.longDateFormat );
    }

    idsFormatter(): void {
        this.conditions.ids = this.conditions.ids.replace(/\n$/gm, '' ).replace(/ /g, '');
    }

    update() {
        this.staffAccountService.getEmail().subscribe(
            ( email: string ) => {
                if ( email ) {
                    this.email = email;
                    this.setUpdateConfirmPopupConfiguration();
                } else {
                    this.setEmailCheckPopupConfiguration();
                }
            },
            error => {
                this.isFailed = true;
            } );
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
        const message: { [key: string]: number | string } = {};
        message[conversionUpdateConfirmParamNames.conversionStatus] = this.conditions.selectedConversionStatus;
        message[conversionUpdateConfirmParamNames.confirmationDate] = this.convertToLongDateFormat( this.conditions.selectedConfirmationDate );
        message[conversionUpdateConfirmParamNames.conversionIds] = this.conditions.ids.split( "\n" ).length;
        message[conversionUpdateConfirmParamNames.email] = this.email;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.updateConfirmMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowUpdateConfirmPopup = true;
                this.updateConfirmPopupConfiguration.messageWithInnerHtml = localizedString;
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

    setUpdateFailPopupConfiguration( error: any ) {
        this.updateFailPopupConfiguration.title = conversionPopupTitleOptions.requestFailedTitle;
        this.updateFailPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.updateFailPopupConfiguration.actionConfirmationButtonClass = conversionPopupActionsButtonClass.xsW30;
        this.updateFailPopupConfiguration.isActionConfirmationButtonLeft = false;
        const message: { [key: string]: string } = {};
        message[conversionUpdateFailParamNames.errorCode] = error.status;
        message[conversionUpdateFailParamNames.errorMessage] = error.error.errorMessage;
        this.localizationService.localizeWithParameters( conversionLocalizationMessages.updateFailMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.isShowUpdateFailPopup = true;
                this.updateFailPopupConfiguration.messageWithInnerHtml = localizedString;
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

    onDateSelected( momentRange: any ): void {
        this.customDate = this.momentService.formatDate( momentRange.end );
        this.conditions.selectedConfirmationDate = this.customDate;
    }

    setDateRangePicker() {
        this.monthlyClosureService.getClosedMonths().subscribe(
            ( closedMonth: ClosureTargetMonth[] ) => {
                const targetDate = this.getMinDate(closedMonth);
                const targetDateMoment = this.momentService.getMomentDate(targetDate);
                const currentDateMoment = this.momentService.getMoment();
                const currentDate = this.momentService.formatDate( currentDateMoment );
                this.customDate = currentDate;
                this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerOptions(
                    currentDate,
                    currentDateMoment.diff(targetDateMoment, 'days'),
                    this.nextDateAvailable,
                    this.momentService.longDateFormat
                );
            },
            error => {
                this.isFailed = true;
            });
    }

    getMinDate(closedMonth: ClosureTargetMonth[]): string {
        let targetDate = closedMonth[0].targetMonth;
        if (closedMonth.length > 1) {
            for (let i = 1; i < closedMonth.length; i++) {
                if (targetDate.localeCompare(closedMonth[i].targetMonth) > 0) {
                    targetDate = closedMonth[i].targetMonth;
                }
            }
        }
        return targetDate + "-01";
    }

    onConfirmationTypeChanged() {
        switch (this.conditions.selectedConversionConfirmationTimeType) {
            case conversionConfirmationTimeType.today:
                this.conditions.selectedConfirmationDate = this.today;
            break;
            case conversionConfirmationTimeType.endOfTargetMonth:
                this.conditions.selectedConfirmationDate = this.lastDayOfClosedTargetMonth;
            break;
            case conversionConfirmationTimeType.custom:
                this.conditions.selectedConfirmationDate = this.customDate;
            break;
        }
    }
}

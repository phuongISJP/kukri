import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import {
    CampaignService,
    ClosureTargetMonth,
    conversionConfirmationTimeType,
    conversionLocalizationMessages,
    ConversionMassApprovalConditions,
    conversionPermissions,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionStatus,
    conversionUpdateConfirmParamNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    LocalizationService,
    MassApprovalService,
    MomentService,
    MonthlyClosureService,
    Permissions,
    PermissionService,
    PopupConfiguration,
    StaffAccountService,
    updateIdType
} from '../../../shared';
import { BaseUpdateComponent } from '../base-update.component';
import { env } from '../../../../environments/environment';
import { forkJoin } from 'rxjs';

@Component( {
    templateUrl: './mass-approval.component.html',
    styleUrls: [
        './mass-approval.component.css'
    ]
} )

export class MassApprovalComponent extends BaseUpdateComponent implements OnInit {
    readonly nextDateAvailable: number = -90;
    conversionStatus = conversionStatus;
    updateIdType = updateIdType;
    email = '';
    campaignValidation: any;
    isShowEmailCheckPopup = false;
    isShowUpdateConfirmPopup = false;
    isShowUpdateFailPopup = false;
    isShowUpdateSuccessPopup = false;
    dateRangePicker: any;
    customDate: any;
    conversionConfirmationTimeType: any = conversionConfirmationTimeType;

    conditions = new ConversionMassApprovalConditions();
    emailCheckPopupConfiguration = new PopupConfiguration();
    updateConfirmPopupConfiguration = new PopupConfiguration();
    updateFailPopupConfiguration = new PopupConfiguration();
    updateSuccessPopupConfiguration = new PopupConfiguration();
    errorMessage: string;
    maxLines = 100000;


    constructor( protected campaignService: CampaignService,
                 protected countryService: CountryService,
                 protected momentService: MomentService,
                 protected monthlyClosureService: MonthlyClosureService,
                 protected permissionService: PermissionService,
                 protected staffAccountService: StaffAccountService,
                 private massApprovalService: MassApprovalService,
                 protected localizationService: LocalizationService,
                 protected dateRangePickerService: DateRangePickerService
    ) {
        super( campaignService, countryService, momentService,
            monthlyClosureService, permissionService, localizationService,
            staffAccountService, dateRangePickerService );
    }

    ngOnInit(): void {
        if ( this.isCountrySelectionEnabled ) {
            this.init();
        } else {
            this.setLastDayOfClosedMonth();
            this.loadCampaigns();
        }
        this.setTodayAsDefault();
        this.hasMassActionApproveCsvShowPermission();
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
        this.conditions.ids = this.conditions.ids.replace( /\n$/gm, '' ).replace( / /g, '' );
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
        message[conversionUpdateConfirmParamNames.conversionIds] = this.conditions.ids.split( '\n' ).length;
        message[conversionUpdateConfirmParamNames.email] = this.email;
        let updateConfirmMessage = conversionLocalizationMessages.updateConfirmMessage;
        if ( this.conditions.selectedConversionStatus != conversionStatus.pending ) {
            message[conversionUpdateConfirmParamNames.confirmationDate]
                = this.convertToLongDateFormat( this.conditions.selectedConfirmationDate );
        } else {
            updateConfirmMessage = conversionLocalizationMessages.updateConfirmMessageIgnoreConfirmmationDate;
        }
        this.localizationService.localizeWithParameters( updateConfirmMessage, message ).subscribe(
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
                const targetDate = this.getMinDate( closedMonth );
                const targetDateMoment = this.momentService.getMomentDate( targetDate );
                const currentDateMoment = this.momentService.getMoment();
                this.customDate = targetDate;
                this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerOptions(
                    targetDate,
                    currentDateMoment.diff( targetDateMoment, 'days' ),
                    this.nextDateAvailable,
                    this.momentService.longDateFormat
                );
            },
            error => {
                this.isFailed = true;
            } );
    }

    getMinDate( closedMonth: ClosureTargetMonth[] ): string {
        return this.momentService.getStartDateOfMonth( closedMonth.reduce( ( a, b ) =>
            a.targetMonth.localeCompare( b.targetMonth ) > 0 ? b : a ).targetMonth );
    }

    onConfirmationTypeChanged() {
        switch ( this.conditions.selectedConversionConfirmationTimeType ) {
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

    hasMassActionApproveCsvShowPermission() {
        forkJoin( [this.permissionService.hasPermission( Permissions.confirmedDateUpdateCsv ),
            this.permissionService.hasPermission( Permissions.approvedToPendingOrRejected ),
            this.permissionService.hasPermission( Permissions.rejectedToPendingOrApproved ),
            this.permissionService.hasPermission( Permissions.pendingToApprovedOrRejected )
        ] ).subscribe( ( [hasPermissionOfActionApproveCsv,
                             hasPermissionOfApprovedToPendingOrRejected,
                             hasPermissionOfRejectedToPendingOrApproved,
                             hasPermissionOfPendingToApprovedOrRejected] ) => {
            this.hasPermissionOfActionApproveCsv = hasPermissionOfActionApproveCsv;
            this.hasPermissionOfApprovedToPendingOrRejected = hasPermissionOfApprovedToPendingOrRejected;
            this.hasPermissionOfRejectedToPendingOrApproved = hasPermissionOfRejectedToPendingOrApproved;
            this.hasPermissionOfPendingToApprovedOrRejected = hasPermissionOfPendingToApprovedOrRejected;
            if ( this.hasPermissionOfApprovedToPendingOrRejected ||
                this.hasPermissionOfRejectedToPendingOrApproved ||
                this.hasPermissionOfPendingToApprovedOrRejected ) {
                this.hasPermission = true;
                this.initStatusWithPermission();
            } else {
                this.errorMessage = conversionPermissions.noPermissions;
                this.hasPermission = false;
            }
        }, error => {
            this.errorMessage = conversionPermissions.noPermissions;
            this.hasPermission = false;
        } );
    }

    initStatusWithPermission() {
        if ( this.hasPermissionOfRejectedToPendingOrApproved || this.hasPermissionOfPendingToApprovedOrRejected ) {
            this.conditions.selectedConversionStatus = conversionStatus.approved;
        } else if ( this.hasPermissionOfApprovedToPendingOrRejected ) {
            this.conditions.selectedConversionStatus = conversionStatus.rejected;
        }
    }
}

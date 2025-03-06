import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
    AlertService,
    bonusDuration,
    BonusService,
    BonusSettingDetails,
    bonusType,
    CountryService,
    CreateBonusSettingRequest,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    Settings,
    SharedFunctions,
    StaffAccountService
} from '../../../../shared';
import { BaseBonusComponent } from '../../base-bonus.component';
import { last, switchMap } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component( {
    selector: 'app-create-bonus-setting',
    templateUrl: './create-bonus-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss'],
} )
export class CreateBonusSettingComponent extends BaseBonusComponent<CreateBonusSettingRequest> implements OnInit {
    @ViewChild( 'dialogContent', { static: false } ) dialogContent: ElementRef;
    createBonusSettingForm: FormGroup;
    today: string;
    readonly previousDateAvailable: number = 365;
    readonly nextDateAvailable: number = -7;
    durations: any[] = [
        { value: bonusDuration.daily, label: bonusDuration.dailyText },
        { value: bonusDuration.monthly, label: bonusDuration.monthlyText },
    ];
    isShowDurations = false;
    bonusOns = this.conversionBonusOns;
    maxSiteIds = 1000;
    settingFormInvalidSubject: Subject<boolean> = new Subject();

    get bonusTypeControl() {
        return this.createBonusSettingForm.get( 'bonusType' );
    }

    get bonusOnControl() {
        return this.createBonusSettingForm.get( 'bonusOn' );
    }

    get rewardTargetMonthFromControl() {
        return this.createBonusSettingForm.get( 'rewardTargetMonthFrom' );
    }

    get rewardTargetMonthToControl() {
        return this.createBonusSettingForm.get( 'rewardTargetMonthTo' );
    }

    get settingsControl() {
        return this.createBonusSettingForm.get( 'settings' );
    }

    constructor(
        protected bonusService: BonusService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected localizationService: LocalizationService,
        protected momentService: MomentService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        public dialogRef: MatDialogRef<CreateBonusSettingComponent>,
        protected alertService: AlertService,
        @Inject( MAT_DIALOG_DATA ) public data: any,
        protected fn: SharedFunctions,
    ) {
        super(
            bonusService,
            fileService,
            countryService,
            localizationService,
            momentService,
            permissionService,
            staffAccountService,
            dateRangePickerService );
    }

    ngOnInit(): void {
        this.initForm();
        this.setSingleDatePicker();
        this.onBonusTypeChange();
    }

    initForm() {
        this.createBonusSettingForm = new FormGroup( {
            bonusType: new FormControl( this.bonusTypes[0].value, [Validators.required] ),
            campaignId: new FormControl( null, [Validators.required] ),
            calculationType: new FormControl( this.calculateTypes[0].value, [Validators.required] ),
            bonusOn: new FormControl( this.bonusOns[0].value, [Validators.required] ),
            budgetCap: new FormControl( null, [Validators.required] ),
            siteIds: new FormControl( null, [Validators.required] ),
            paymentBy: new FormControl( this.paymentBy[0].value, [Validators.required] ),
            rewardTargetMonthFrom: new FormControl( null ),
            rewardTargetMonthTo: new FormControl( null ),
            settings: new FormControl( [], [Validators.required] ),
        } );
    }

    closePopup() {
        this.dialogRef.close();
    }

    getSettingConfig( settings: Settings[] ) {
        this.settingsControl.setValue( settings );
    }

    setSingleDatePicker() {
        this.today = this.momentService.getDateToday();
        this.rewardTargetMonthFromControl.setValue( this.today );
        this.rewardTargetMonthToControl.setValue( this.today );
        this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerOptions(
            this.today,
            this.previousDateAvailable,
            this.nextDateAvailable,
            this.momentService.longDateFormat
        );
    }

    onSubmit() {
        this.isLoading = true;
        const siteIds = this.fn.transformTextToNumberList( this.createBonusSettingForm.value.siteIds );
        if ( siteIds && siteIds.length > this.maxSiteIds ) {
            this.isLoading = false;
            this.alertService.showError( 'The maximum number of site ids is ' + this.maxSiteIds );
            return;
        }
        const payload = this.prepareCreatePayload( this.createBonusSettingForm.value );
        if ( !this.validPayloadSetting( payload.settings ) ) {
            this.isLoading = false;
            return;
        }
        let bonusSettingId = null;
        this.bonusService.insertBonusSetting( payload ).pipe(
            switchMap( ( response ) => {
                bonusSettingId = response.body;
                return this.bonusService.getBonusSettingDetails( bonusSettingId );
            } )
        ).subscribe( ( bonusSettingDetail: BonusSettingDetails ) => {
                this.isLoading = false;
                this.alertService.showSuccess( 'Create bonus setting successfully' );
                bonusSettingDetail.bonusSettingId = bonusSettingId;
                this.dialogRef.close( bonusSettingDetail );
            },
            ( err ) => {
                this.isLoading = false;
                this.alertService.showError( err.error.errorMessage );
            } );
    }

    prepareCreatePayload( formData: any ): CreateBonusSettingRequest {
        const siteIds = this.fn.transformTextToNumberList( formData.siteIds );
        const settings = this.fn.sortingBonusSettings(formData.settings);
        const payload = new CreateBonusSettingRequest(
            formData.bonusType,
            +formData.campaignId,
            siteIds,
            formData.rewardTargetMonthFrom,
            formData.rewardTargetMonthTo,
            formData.paymentBy,
            formData.bonusOn,
            +formData.budgetCap,
            formData.calculationType,
            settings
        );
        if ( formData.duration ) {
            Object.assign( payload, { durationType: formData.duration } );
        }
        return payload;
    }

    onRewardTargetMonthFromSelected( event: any ) {
        const date = this.momentService.formatDate( event.start );
        this.rewardTargetMonthFromControl.setValue( date  );
    }

    onRewardTargetMonthToSelected( event: any ) {
        const date = this.momentService.formatDate( event.end );
        this.rewardTargetMonthToControl.setValue( date  );
    }

    onBonusTypeChange() {
        this.bonusTypeControl.valueChanges.subscribe( ( value: string ) => {
            switch ( value ) {
                case bonusType.fixed:
                    this.isShowDurations = true;
                    this.createBonusSettingForm.addControl( 'duration', new FormControl( this.durations[0].value ) );
                    this.bonusOns = this.fixedBonusOns;
                    break;
                case bonusType.conversion:
                    this.isShowDurations = false;
                    this.createBonusSettingForm.removeControl( 'duration' );
                    this.bonusOns = this.conversionBonusOns;
            }
            this.bonusOnControl.setValue( this.bonusOns[0].value );
        } );
    }

    scrollToBottom() {
        try {
            this.dialogContent.nativeElement.scrollTop = this.dialogContent.nativeElement.scrollHeight;
        } catch ( err ) {
        }
    }

    settingFormInvalid(event: boolean) {
        this.settingFormInvalidSubject.next(event);
        this.settingsControl.setErrors(event ? { settingInvalid: true } : null);
    }

    private validPayloadSetting( settings: Settings[] ): boolean {
        if ( settings.length > 0 ) {
            const latestSettingItem = settings[settings.length - 1];
            if ( latestSettingItem.lessThan ) {
                this.alertService.showError( 'Less Than value of Latest Setting must be empty' );
                this.isLoading = false;
                return false;
            }
        }

        if ( settings.length > 1 ) {
            const invalidSetting = settings.some( (( setting, index ) =>
                !setting.lessThan && index < (settings.length - 1)) );
            if ( invalidSetting ) {
                this.alertService.showError( 'Setting Invalid. Please add missing \'less than\' value!' );
                this.isLoading = false;
                return false;
            }
        }
        return true;
    }
}

import {ChangeDetectorRef, Component, Inject, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormControl, FormGroup} from "@angular/forms";
import {
    AlertService,
    bonusOn,
    BonusService,
    bonusType,
    CountryService,
    CreateBonusSettingConditions,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from "../../../../shared";
import {BaseBonusComponent} from "../../base-bonus.component";

@Component({
    selector: 'app-create-bonus-setting',
    templateUrl: './create-bonus-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class CreateBonusSettingComponent extends BaseBonusComponent<CreateBonusSettingConditions> implements OnInit {
    createBonusSettingForm: FormGroup;
    today: string;
    readonly previousDateAvailable: number = 365;
    readonly nextDateAvailable: number = -7;
    settingsConfig: any[] = [];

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
        @Inject(MAT_DIALOG_DATA) public data: any,
    ) {
        super(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService);
    }

    ngOnInit(): void {
        this.initForm()
        this.setSingleDatePicker();
    }

    initForm() {
        this.createBonusSettingForm = new FormGroup({
            bonus_type: new FormControl(this.bonusTypes[0].value),
            campaign_id: new FormControl(''),
            calculation_type: new FormControl(this.calculateTypes[0].value),
            bonus_on: new FormControl(this.bonusOns[0]),
            budget_cap: new FormControl([]),
            site_ids: new FormControl([]),
            payment_by: new FormControl(this.paymentBy[0].value),
            reward_target_month_from: new FormControl(''),
            reward_target_month_to: new FormControl(''),
            settings: new FormControl([]),
        })
       this.onBonusTypeChange(this.bonusTypes[0].value)
    }

    get settings() {
        return this.createBonusSettingForm.get('settings');
    }

    closePopup() {
        this.dialogRef.close();
    }

    getSettingConfig($event: any) {
        this.settingsConfig = $event;
    }

    setSingleDatePicker() {
        this.today = this.momentService.getDateToday();
        this.dateRangePicker = this.dateRangePickerService.generateDateSinglePickerOptions(
            this.today,
            this.previousDateAvailable,
            this.nextDateAvailable,
            this.momentService.longDateFormat
        );
    }

    onSubmit() {
        this.settings.patchValue(this.settingsConfig);
        this.openCreateSuccessPopup();
    }

    private openCreateSuccessPopup() {
        this.dialogRef.close();
        this.message = 'Create bonus setting successfully';
        this.alertService.showSuccess(this.message);
    }

    onRewardTargetMonthFromSelected($event: any) {

    }

    onRewardTargetMonthToSelected($event: any) {

    }

    onBonusTypeChange(value: string) {
        if (value === bonusType.fixed) {
            this.bonusOns = [bonusOn.publisherRewardApproved];
        } else {
            this.bonusOns = [
                bonusOn.conversionCountApproved,
                bonusOn.totalTransactionAmount,
                bonusOn.multipleConversionPublisherRewardApproved
            ];
        }
    }
}

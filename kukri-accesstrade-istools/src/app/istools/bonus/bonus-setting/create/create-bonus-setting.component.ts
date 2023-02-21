import {Component, Inject, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormControl, FormGroup} from "@angular/forms";
import {
    BonusService,
    CountryService,
    dailyReportMaxDays,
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
export class CreateBonusSettingComponent extends BaseBonusComponent<any> implements OnInit {
    createBonusSettingForm: FormGroup;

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
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
        super(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService);
    }

    bonusTypes: any[] = [
        {name: "Conversion Bonus", value: 'CONVERSION'},
        {name: "Fixed Bonus", value: 'FIXED'},
    ];

    ngOnInit(): void {
        this.initForm()
    }

    initForm() {
        this.createBonusSettingForm = new FormGroup({
            period: new FormControl(''),
            bonus_type: new FormControl(0),
            campaign_ids: new FormControl([]),
            bonus_setting_ids: new FormControl([]),
            site_ids: new FormControl([]),
        })
    }

    closePopup() {
        this.dialogRef.close();
    }

    getSettingConfig($event: any) {
        console.log($event)
    }

    onDateRangeSelected(momentRange: any): void {
        this.conditions.fromDate = this.momentService.formatDate(momentRange.start);
        this.conditions.toDate = this.momentService.formatDate(momentRange.end);
    }
}

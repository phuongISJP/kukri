import {Component, OnInit} from '@angular/core';
import {
    BonusService,
    BonusSettingConditions,
    BonusSettingData,
    bonusSettingStatus,
    bonusType,
    CountryService,
    dailyReportMaxDays,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from "../../../shared";
import {FormControl, FormGroup} from "@angular/forms";
import {BaseBonusComponent} from "../base-bonus.component";
import {MatCheckboxChange} from "@angular/material/checkbox";
import {MatDialog} from "@angular/material/dialog";
import {AddBonusSettingDetailsComponent} from "./add-bonus-setting-details/add-bonus-setting-details.component";
import {CreateBonusSettingComponent} from "./create/create-bonus-setting.component";
import {BonusDetailsComponent} from "./bonus-details/bonus-details.component";

@Component({
    selector: 'app-bonus-setting',
    templateUrl: './bonus-setting.component.html',
    styleUrls: ['./bonus-setting.component.scss']
})
export class BonusSettingComponent extends BaseBonusComponent<BonusSettingConditions> implements OnInit {
    statuses: any[] = [
        {name: bonusSettingStatus.activeText, value: bonusSettingStatus.active, checked: true},
        {name: bonusSettingStatus.deactiveText, value: bonusSettingStatus.deactive, checked: true}
    ];

    selectedStatuses: string[] = [];
    isFixedBonus: boolean = false;

    filterForm: FormGroup;
    bonusSettingData: BonusSettingData[] = [];
    randomDate: any;

    ACTIVE = bonusSettingStatus.active;
    DEACTIVE = bonusSettingStatus.deactive;

    constructor(
        protected bonusService: BonusService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected localizationService: LocalizationService,
        protected momentService: MomentService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        public dialog: MatDialog
    ) {
        super(bonusService, fileService, countryService, localizationService, momentService, permissionService, staffAccountService, dateRangePickerService);
        this.randomDate = new Date(`2022-${Math.floor(Math.random() * 12) + 2}-${Math.floor(Math.random() * 31) + 1}`);
    }

    ngOnInit() {
        this.initForm();
        this.initStatuses();
        this.initConditions();
        this.initDateRangePicker(this.getConditions().fromDate, this.getConditions().toDate, dailyReportMaxDays);

    }

    initForm() {
        this.filterForm = new FormGroup({
            period: new FormControl(''),
            bonus_type: new FormControl(this.bonusTypes[0].value),
            bonus_setting_ids: new FormControl(''),
            statuses: new FormControl([]),
            campaign_ids: new FormControl(''),
            site_ids: new FormControl(''),
        });
    }

    onDateRangeSelected(momentRange: any): void {
        this.conditions.fromDate = this.momentService.formatDate(momentRange.start);
        this.conditions.toDate = this.momentService.formatDate(momentRange.end);
    }

    initConditions(): void {
        let fromDate: string = this.momentService.formatDate(this.momentService.getMomentStartDateOfThisMonth());
        let toDate: string = this.momentService.getDateToday();
        this.conditions = new BonusSettingConditions(fromDate, toDate);
        this.conditions.statuses = this.selectedStatuses;
    };

    handleSearch() {
        this.conditions.statuses = this.selectedStatuses;
        this.isFixedBonus = this.filterForm.value.bonus_type === bonusType.fixed;
        this.getBonusSettingData();
    }

    getBonusSettingData() {
        this.bonusService.getBonusSettingData(this.conditions).subscribe({
            next: (response: any) => {
                this.bonusSettingData = response.data;
                this.isFailed = false;
            },
            error: (error: any) => {
                this.isFailed = true
            }
        })
    }

    handleCheck($event: MatCheckboxChange) {
        if ($event.checked) {
            this.selectedStatuses.push($event.source.name);
        } else {
            this.selectedStatuses = this.selectedStatuses.filter(item => item !== $event.source.name);
        }
        this.filterForm.value.statuses = this.selectedStatuses;
    }

    initStatuses() {
        this.selectedStatuses = this.statuses.filter((status: any) => status.checked).map((status: any) => status.value);
        this.filterForm.get('statuses').setValue(this.selectedStatuses);
    }

    handleAddBonusSetting(item: BonusSettingData) {
        this.dialog.open(AddBonusSettingDetailsComponent, {
            width: '920px',
            data: item,
            disableClose: true
        });
    }

    pageChanged($event: any) {

    }

    handleCreate() {
        this.dialog.open(CreateBonusSettingComponent, {
            autoFocus: false,
            width: '920px',
            data: null,
            disableClose: true
        });
    }

    openBonusSettingDetail(campaignId: number) {
        this.dialog.open(BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: campaignId,
            disableClose: true
        })
    }
}

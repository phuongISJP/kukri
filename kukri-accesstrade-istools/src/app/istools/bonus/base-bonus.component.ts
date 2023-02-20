import {
    BonusService,
    CountryService,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    PopupConfiguration,
    StaffAccountService
} from '../../shared';
import {Component} from '@angular/core';

@Component({
    selector: 'app-base-bonus',
    template: '<router-outlet></router-outlet>'
})
export class BaseBonusComponent<C> {
    dateRangePicker: any;
    conditions: C;
    email: string = '';
    isShowEmailCheckPopup: boolean = false;
    files: File[] = [];
    isFailed: boolean = false;
    emailCheckPopupConfiguration = new PopupConfiguration();
    totalItems: number = 0;
    currentPageSize: number = 0;

    constructor(
        protected bonusService: BonusService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected localizationService: LocalizationService,
        protected momentService: MomentService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
    ) {
    }

    ngOnInit() {
    }

    initDateRangePicker(fromDate: string, toDate: string, dailyReportMaxDays: number): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions(fromDate, toDate, dailyReportMaxDays);
    }

    getConditions(): C {
        return this.conditions;
    };
}

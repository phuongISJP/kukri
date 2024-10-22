import {
    bonusOn,
    BonusService,
    bonusType,
    calculateType,
    CountryService,
    DateRangePickerService,
    FileService,
    Item,
    LocalizationService,
    MomentService,
    paymentBy,
    PermissionService,
    PopupConfiguration,
    StaffAccountService
} from '../../shared';
import { Component, OnInit } from '@angular/core';

@Component( {
    selector: 'app-base-bonus',
    template: '<router-outlet></router-outlet>'
} )
export class BaseBonusComponent<C> implements OnInit {
    dateRangePicker: any;
    conditions: C;
    email = '';
    isShowEmailCheckPopup = false;
    files: File[] = [];
    isFailed = false;
    isLoading = false;
    emailCheckPopupConfiguration = new PopupConfiguration();
    totalItems = 0;
    currentPageSize = 0;
    message = '';

    isShowRegisterConfirmPopup = false;
    isShowRegisterFailPopup = false;
    isShowRegisterSuccessPopup = false;
    bonusCount = 0;
    registerConfirmPopupConfiguration = new PopupConfiguration();
    registerFailPopupConfiguration = new PopupConfiguration();
    registerSuccessPopupConfiguration = new PopupConfiguration();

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

    bonusTypes: Item[] = [
        { name: bonusType.conversionBonusText, value: bonusType.conversion },
        { name: bonusType.fixedBonusText, value: bonusType.fixed },
    ];

    paymentBy: Item[] = [
        { name: paymentBy.atText, value: paymentBy.at },
        { name: paymentBy.merchantText, value: paymentBy.merchant },
    ];

    calculateTypes: Item[] = [
        { name: calculateType.fixedText, value: calculateType.fixed },
        { name: calculateType.percentageText, value: calculateType.percentage },
    ];

    conversionBonusOns: Item[] = [bonusOn[0]];
    fixedBonusOns: Item[] = [bonusOn[1], bonusOn[2], bonusOn[3]];

    ngOnInit() {

    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }

    getConditions(): C {
        return this.conditions;
    }
}

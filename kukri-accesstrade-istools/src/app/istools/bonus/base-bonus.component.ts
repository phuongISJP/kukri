import {
    bonusOn,
    BonusService,
    bonusType,
    calculateType,
    CountryService,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    paymentBy,
    PermissionService,
    PopupConfiguration,
    StaffAccountService
} from '../../shared';
import { Component } from '@angular/core';

@Component( {
    selector: 'app-base-bonus',
    template: '<router-outlet></router-outlet>'
} )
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
    message: string = '';

    isShowRegisterConfirmPopup: boolean = false;
    isShowRegisterFailPopup: boolean = false;
    isShowRegisterSuccessPopup: boolean = false;
    bonusCount: number = 0;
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

    bonusTypes: any[] = [
        { name: bonusType.conversionBonusText, value: bonusType.conversion },
        { name: bonusType.fixedBonusText, value: bonusType.fixed },
    ];

    paymentBy: any[] = [
        { name: paymentBy.atText, value: paymentBy.at },
        { name: paymentBy.merchantText, value: paymentBy.merchant },
    ];

    calculateTypes: any[] = [
        { name: calculateType.fixedText, value: calculateType.fixed },
        { name: calculateType.percentageText, value: calculateType.percentage },
    ];

    conversionBonusOns: any[] = [bonusOn.publisherRewardApproved];

    fixedBonusOns: any[] = [bonusOn.conversionCountApproved,
        bonusOn.totalTransactionAmount,
        bonusOn.multipleConversionPublisherRewardApproved]

    ngOnInit() {
    }

    initDateRangePicker( fromDate: string, toDate: string, dailyReportMaxDays: number ): void {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate, dailyReportMaxDays );
    }

    getConditions(): C {
        return this.conditions;
    };
}

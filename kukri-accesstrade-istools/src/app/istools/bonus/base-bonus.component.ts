import {
    bonusLocalizationMessages, BonusService,
    conversionLocalizationMessages,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionUpdateConfirmParamNames,
    conversionUpdateEmailParamNames,
    conversionUpdateFailParamNames,
    conversionUpdateMessages,
    CountryService,
    defaultPopupActionsButtonName,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    PopupConfiguration,
    StaffAccountService
} from '../../shared';
import {Component} from '@angular/core';
import {env} from '../../../environments/environment';
import * as moment from 'moment';

@Component({
    selector: 'app-base-bonus',
    template: '<router-outlet></router-outlet>'
})
export class BaseBonusComponent<C> {
    conditions: C;
    email: string = '';
    isShowEmailCheckPopup: boolean = false;
    isShowRegisterConfirmPopup: boolean = false;
    isShowRegisterFailPopup: boolean = false;
    isShowRegisterSuccessPopup: boolean = false;
    files: File[] = [];
    bonusCount: number = 0;
    isFailed: boolean = false;
    emailCheckPopupConfiguration = new PopupConfiguration();
    registerConfirmPopupConfiguration = new PopupConfiguration();
    registerFailPopupConfiguration = new PopupConfiguration();
    registerSuccessPopupConfiguration = new PopupConfiguration();

    constructor(
        public bonusService: BonusService,
        public fileService: FileService,
        public countryService: CountryService,
        public localizationService: LocalizationService,
        public momentService: MomentService,
        public permissionService: PermissionService,
        public staffAccountService: StaffAccountService,

    ) {
    }

    ngOnInit() {
    }
}
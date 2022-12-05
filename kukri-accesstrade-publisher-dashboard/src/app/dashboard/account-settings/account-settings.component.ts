import {Component} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ActivatedRoute, Router} from '@angular/router';
import {
    AccountSettingsTabs,
    BANK_ACCOUNT_TAB_INDEX,
    BankAccountService,
    CHANGE_PASSWORD_TAB_INDEX,
    ItemTab,
    PROFILE_TAB_INDEX,
    PROPERTIES_TAB_INDEX,
    SiteService
} from '../../shared';

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component({
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
})

export class AccountSettingsComponent {
    accountSettingsTabs: ItemTab[] = AccountSettingsTabs;

    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected bankAccountService: BankAccountService,
        protected siteService: SiteService
    ) {
        activatedRoute.url.subscribe((val) => {
            this.setCurrentTab(this.router.url);
        });
    }

    ngOnInit() {
        this.bankAccountService.bankAccountIsRequired$.subscribe(isRequired => {
            this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = isRequired;
        });
        this.siteService.sitesIsEmpty$.subscribe(isRequired => {
            this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isRequired = isRequired;
        });
    }

    setCurrentTab(currentUrl: string): void {
        this.accountSettingsTabs[PROFILE_TAB_INDEX].isCurrentTab = currentUrl.includes('publisher-account/show') || currentUrl.includes('publisher-account/edit');
        this.accountSettingsTabs[CHANGE_PASSWORD_TAB_INDEX].isCurrentTab = currentUrl.indexOf('update-password') > -1;
        this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isCurrentTab = currentUrl.indexOf('bank-account') > -1;
        this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isCurrentTab = currentUrl.indexOf('sites') > -1;
    }
}



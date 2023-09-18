import {Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ActivatedRoute, Router} from '@angular/router';
import {
    AccountSettingsTabs,
    AccountTabName,
    AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    BankAccountService,
    CHANGE_PASSWORD_TAB_INDEX,
    ItemTab,
    PROFILE_TAB_INDEX,
    PROPERTIES_TAB_INDEX,
    PropertyTabPaths,
    SiteService
} from '../../shared';

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component({
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
})

export class AccountSettingsComponent implements OnInit {
    accountSettingsTabs: ItemTab[] = AccountSettingsTabs;
    notice: string = 'Fill in your bank account details to ensure prompt payments.';

    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected bankAccountService: BankAccountService,
        protected siteService: SiteService
    ) {
    }

    ngOnInit() {
        this.bankAccountService.bankAccountIsRequired$.subscribe(isRequired => {
            this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = isRequired;
        });
        this.siteService.sitesIsEmpty$.subscribe(isRequired => {
            this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isRequired = isRequired;
        });
        this.activatedRoute.url.subscribe((val) => {
            this.setCurrentTab(window.location.href);
        });
    }

    navigateTo(tab: ItemTab) {
        const label = tab.label;
        switch (label) {
            case AccountTabName.profile:
                this.router.navigate([AccountTabPath.profile], {relativeTo: this.activatedRoute});
                break;
            case AccountTabName.changePassword:
                this.router.navigate([AccountTabPath.changePassword], {relativeTo: this.activatedRoute});
                break;
            case AccountTabName.bankAccount:
                this.router.navigate([AccountTabPath.bankAccount], {relativeTo: this.activatedRoute});
                break;
            case AccountTabName.properties:
                if (!tab.isRequired) {
                    this.router.navigate([AccountTabPath.properties], {relativeTo: this.activatedRoute});
                } else {
                    this.router.navigate([PropertyTabPaths.new], {relativeTo: this.activatedRoute});
                }
                break;
        }
    }

    setCurrentTab(currentUrl: string): void {
        this.accountSettingsTabs[PROFILE_TAB_INDEX].isCurrentTab = currentUrl.includes('publisher-account/show') || currentUrl.includes('publisher-account/edit');
        this.accountSettingsTabs[CHANGE_PASSWORD_TAB_INDEX].isCurrentTab = currentUrl.indexOf('update-password') > -1;
        this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isCurrentTab = currentUrl.indexOf('bank-account') > -1;
        this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isCurrentTab = currentUrl.indexOf('properties') > -1;
    }

    protected readonly BANK_ACCOUNT_TAB_INDEX = BANK_ACCOUNT_TAB_INDEX;
}



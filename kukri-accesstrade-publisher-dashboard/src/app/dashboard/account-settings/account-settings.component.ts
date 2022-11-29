import {Component} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {ActivatedRoute, Router} from "@angular/router";
import {AccountTabName, AccountTabPath, BankAccount, BankAccountService, ItemTab, SiteService} from "../../shared";

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component({
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
})

export class AccountSettingsComponent {

    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected bankAccountService: BankAccountService,
        protected siteService: SiteService
    ) {
        activatedRoute.url.subscribe((val) => {
            this.currentTab(this.router.url);
        });
    }

    ngOnInit() {
        this.bankAccountService.bankAccountIsRequest$.subscribe(isRequest => {
            this.accountSettingsTabs[2].isRequest = isRequest;
        })
        this.siteService.sitesIsEmpty$.subscribe(isRequest => {
            this.accountSettingsTabs[3].isRequest = isRequest;
        });
    }

    accountSettingsTabs: ItemTab[] = [
        new ItemTab(AccountTabName.profile, AccountTabPath.profilePath),
        new ItemTab(AccountTabName.changePassword, AccountTabPath.changePasswordPath),
        new ItemTab(AccountTabName.bankAccount, AccountTabPath.bankAccountPath),
        new ItemTab(AccountTabName.properties, AccountTabPath.propertiesPath),
    ]

    currentTab(currentUrl: string): void {
        this.accountSettingsTabs[0].isCurrentTab = currentUrl.includes('publisher-account/show') || currentUrl.includes('publisher-account/edit');
        this.accountSettingsTabs[1].isCurrentTab = currentUrl.indexOf('update-password') > -1;
        this.accountSettingsTabs[2].isCurrentTab = currentUrl.indexOf('bank-account') > -1;
        this.accountSettingsTabs[3].isCurrentTab = currentUrl.indexOf('sites') > -1;
    }
}



import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    AccountChecking,
    AccountSettingsTabs,
    AccountTabName,
    AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    CHANGE_PASSWORD_TAB_INDEX,
    CountryService,
    deviceBreakPoints,
    ItemTab,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    MinimumPaymentDetails,
    PagesService,
    PaymentsService,
    PROFILE_TAB_INDEX,
    PROPERTIES_TAB_INDEX,
    PropertyTabPaths,
    SiteService
} from '../../shared';
import { AppState } from '../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountSettingChecking } from '../../store/selectors/account.selectors';
import { NoticeType } from '../../shared/models/at-notice/at-nottice.model';

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component({
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
})

export class AccountSettingsComponent implements OnInit {
    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected siteService: SiteService,
        protected countryService: CountryService,
        protected paymentService: PaymentsService,
        private pagesService: PagesService,
        private store: Store<AppState>
    ) {
        this.pagesService.pageTitle.next('Account Settings');
    }
    availablePayment = 0;
    paymentMinimumAmount = 0;
    percent = 0;
    publisherCurrency: string;
    countryCode: string;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    minimumInternalPayment: number;
    minimumInternationalPayment: number;
    isLoading = false;
    notice = 'Fill in your bank account details to ensure prompt payments.';
    accountSettingsTabs: ItemTab[] = AccountSettingsTabs;

    protected readonly BANK_ACCOUNT_TAB_INDEX = BANK_ACCOUNT_TAB_INDEX;
    protected readonly window = window;
    protected readonly AccountTabPath = AccountTabPath;
    protected readonly deviceBreakPoints = deviceBreakPoints;
    protected readonly NoticeType = NoticeType;

    ngOnInit() {
        this.paymentService.getPaymentSummary().subscribe({
            next: (paymentSummary) => {
                this.availablePayment = paymentSummary.availablePayment;
                this.isLoading = false;
            },
            error: (err) => {
                this.isLoading = false;
            },
        });

        this.store.select( selectAccountSettingChecking ).subscribe( ( response: AccountChecking ) => {
            this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = !response.isBankAccountValid;
        } );

        this.activatedRoute.url.subscribe((val) => {
            this.setCurrentTab(window.location.href);
        });
    }

    navigateTo(tab: ItemTab) {
        switch (tab.label) {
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
            default:
                this.router.navigate([AccountTabPath.profile], {relativeTo: this.activatedRoute});
        }
    }

    setCurrentTab(currentUrl: string): void {
        this.accountSettingsTabs[PROFILE_TAB_INDEX].isCurrentTab = currentUrl.includes('publisher-account/show') || currentUrl.includes('publisher-account/edit');
        this.accountSettingsTabs[CHANGE_PASSWORD_TAB_INDEX].isCurrentTab = currentUrl.indexOf('update-password') > -1;
        this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isCurrentTab = currentUrl.indexOf('bank-account') > -1;
        this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isCurrentTab = currentUrl.indexOf('properties') > -1;
    }
}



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
    CountryService,
    ItemTab,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    MinimumPaymentDetails,
    PaymentsService,
    PROFILE_TAB_INDEX,
    PROPERTIES_TAB_INDEX,
    PropertyTabPaths,
    SiteService,
    UserCurrencies
} from '../../shared';

/**
 *    This class represents the lazy loaded HomeComponent.
 */

@Component({
    templateUrl: 'account-settings.component.html',
    styleUrls: ['account-settings.component.scss']
})

export class AccountSettingsComponent implements OnInit {
    availablePayment = 0;
    paymentMinimumAmount = 0;
    percent = 0;
    publisherCurrency: string;
    countryCode: string;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    minimumInternalPayment: number;
    minimumInternationalPayment: number;
    isLoading = false;
    notice: string = 'Fill in your bank account details to ensure prompt payments.';

    constructor(
        protected translate: TranslateService,
        public router: Router,
        protected activatedRoute: ActivatedRoute,
        protected bankAccountService: BankAccountService,
        protected siteService: SiteService,
        protected countryService: CountryService,
        protected paymentService: PaymentsService
    ) {
    }

    accountSettingsTabs: ItemTab[] = AccountSettingsTabs;

    protected readonly BANK_ACCOUNT_TAB_INDEX = BANK_ACCOUNT_TAB_INDEX;

    ngOnInit() {
        this.activatedRoute.url.subscribe((val) => {
            this.setCurrentTab(this.router.url);
        });
        this.getMinimumPaymentDetails();
        this.paymentService.getPaymentSummary().subscribe({
            next: (paymentSummary) => {
                this.availablePayment = paymentSummary.availablePayment;
                this.isLoading = false;
            },
            error: (err) => {
                this.isLoading = false;
            },
        });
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

    getProcess = () => {
        if (this.availablePayment > 0) {
            this.percent = this.availablePayment / this.paymentMinimumAmount * 100;
            return Math.round(this.percent);
        }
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

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        };
    }

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails: MinimumPaymentDetails) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number(minimumPaymentDetails.minimumAmount);
                this.setMinimumPaymentTooltip(this.publisherCurrency);
            }
        );
    }

    setMinimumPaymentTooltip(currency: string): void {
        switch (currency) {
            case UserCurrencies.IDR:
                this.minimumInternalPayment = MinimumPayment.ID;
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
                break;
            case UserCurrencies.SGD:
                this.minimumInternalPayment = MinimumPayment.SG;
                this.minimumInternationalPayment = MinimumPayment.SG_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_SG;
                break;
            case UserCurrencies.MYR:
                this.minimumInternalPayment = MinimumPayment.MY;
                this.minimumInternationalPayment = MinimumPayment.MY_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_MY;
                break;
            case UserCurrencies.THB:
                this.minimumInternalPayment = MinimumPayment.TH;
                this.minimumInternationalPayment = MinimumPayment.TH_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_TH;
                break;
            default:
                this.minimumInternalPayment = MinimumPayment.ID;
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
        }
    }
}



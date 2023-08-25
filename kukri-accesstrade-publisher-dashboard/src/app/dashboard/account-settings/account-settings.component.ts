import {AfterViewChecked, AfterViewInit, Component, OnInit} from '@angular/core';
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
    MIN_PAYMENT_INTERNAL_VALUE_ID,
    MIN_PAYMENT_INTERNAL_VALUE_MY,
    MIN_PAYMENT_INTERNAL_VALUE_SG,
    MIN_PAYMENT_INTERNAL_VALUE_TH,
    MIN_PAYMENT_INTERNATIONAL_VALUE_ID,
    MIN_PAYMENT_INTERNATIONAL_VALUE_MY,
    MIN_PAYMENT_INTERNATIONAL_VALUE_SG,
    MIN_PAYMENT_INTERNATIONAL_VALUE_TH,
    MIN_PAYMENT_TOOLTIP,
    MinimumPaymentDetails,
    PaymentsService,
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

export class AccountSettingsComponent implements OnInit, AfterViewInit {
    availablePayment = 0;
    paymentMinimumAmount = 0;
    percent = 0;
    publisherCurrency: string;
    countryCode = '';
    countryName = '';
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP;
    minInternal: string;
    minInternational: string;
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
            },
            error: (err) => {},
        });
        this.bankAccountService.bankAccountIsRequired$.subscribe(isRequired => {
            this.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = isRequired;
        });
        this.siteService.sitesIsEmpty$.subscribe(isRequired => {
            this.accountSettingsTabs[PROPERTIES_TAB_INDEX].isRequired = isRequired;
        });
    }

    ngAfterViewInit() {
        this.getProcess();
    }
    getProcess = () => {
        if (this.availablePayment > 0) {
            this.percent = this.availablePayment / this.paymentMinimumAmount * 100;
            const element = document.getElementsByClassName('progress-bar')[0];
            if (element) {
                element.animate([
                    {width: '0%'},
                    {width: this.percent + '%'}
                ], {
                    duration: 500,
                    iterations: 1,
                    fill: 'forwards'
                });
            }
            if (this.percent > 5) {
                return this.percent;
            } else {
                return 5;
            }
        } else {
            return 0;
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
            }
        );
        this.countryService.getCountries().subscribe({
            next: (countries) => {
                this.countryCode = countries[0].code;
                this.countryName = countries[0].name;
                this.setMinimumPaymentTooltip(this.countryCode);
            },
        });
    }

    setMinimumPaymentTooltip(countryCode: string): void {
        switch (countryCode) {
            case 'ID':
                this.minInternal = MIN_PAYMENT_INTERNAL_VALUE_ID;
                this.minInternational = MIN_PAYMENT_INTERNATIONAL_VALUE_ID;
                break;
            case 'SG':
                this.minInternal = MIN_PAYMENT_INTERNAL_VALUE_SG;
                this.minInternational = MIN_PAYMENT_INTERNATIONAL_VALUE_SG;
                break;
            case 'MY':
                this.minInternal = MIN_PAYMENT_INTERNAL_VALUE_MY;
                this.minInternational = MIN_PAYMENT_INTERNATIONAL_VALUE_MY;
                break;
            case 'TH':
                this.minInternal = MIN_PAYMENT_INTERNAL_VALUE_TH;
                this.minInternational = MIN_PAYMENT_INTERNATIONAL_VALUE_TH;
                break;
            default:
                this.countryName = 'Indonesia';
                this.minInternal = MIN_PAYMENT_INTERNAL_VALUE_ID;
                this.minInternational = MIN_PAYMENT_INTERNATIONAL_VALUE_ID;
        }
    }
}



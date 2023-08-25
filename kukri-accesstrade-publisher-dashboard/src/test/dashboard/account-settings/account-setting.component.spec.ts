import {inject, TestBed} from '@angular/core/testing';
import {AccountSettingsComponent} from '../../../app/dashboard/account-settings/account-settings.component';
import {TranslateService} from "@ngx-translate/core";
import {ActivatedRoute, Router} from "@angular/router";
import {
    AccountTabName, AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    BankAccountService,
    CountryService, ItemTab,
    MIN_PAYMENT_INTERNAL_VALUE_ID,
    MIN_PAYMENT_INTERNAL_VALUE_MY,
    MIN_PAYMENT_INTERNAL_VALUE_SG,
    MIN_PAYMENT_INTERNAL_VALUE_TH,
    MIN_PAYMENT_INTERNATIONAL_VALUE_ID,
    MIN_PAYMENT_INTERNATIONAL_VALUE_MY,
    MIN_PAYMENT_INTERNATIONAL_VALUE_SG,
    MIN_PAYMENT_INTERNATIONAL_VALUE_TH,
    PaymentsService, PROPERTIES_TAB_INDEX, PropertyTabPaths,
    SiteService
} from "../../../app";
import {of} from "rxjs";

export class MockTranslateService {

}

class MockRouter {
    navigate(...params: any) {
        return of(null);
    }
}

class MockActivatedRoute {
    url = of('');
}

class MockBankAccountService {
    bankAccountIsRequired$ = of(true);
}

class MockSiteService {
    sitesIsEmpty$ = of(false);
}

class MockCountryService {
    getCountries() {
        return of([{
            code: 'ID',
            name: 'Indonesia'
        }]);
    }

    getMinimumPaymentDetails() {
        return of({});
    }
}

class MockPaymentsService {
    getPaymentSummary() {
        return of({availablePayment: 100});
    }
}

describe('AccountSettingsComponent Test', () => {
    let underTest: AccountSettingsComponent;
    const mockTranslateService = new MockTranslateService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockBankAccountService = new MockBankAccountService();
    const mockSiteService = new MockSiteService();
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: TranslateService, useValue: mockTranslateService},
                {provide: Router, useValue: mockRouter},
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: SiteService, useValue: mockSiteService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: PaymentsService, useValue: mockPaymentsService}
            ]
        });
    });

    beforeEach(inject([TranslateService, Router, ActivatedRoute, BankAccountService, SiteService, CountryService, PaymentsService],
        (
            translateService: TranslateService,
            router: Router,
            activatedRoute: ActivatedRoute,
            bankAccountService: BankAccountService,
            siteService: SiteService,
            countryService: CountryService,
            paymentsService: PaymentsService) => {
            underTest = new AccountSettingsComponent(
                translateService,
                router,
                activatedRoute,
                bankAccountService,
                siteService,
                countryService,
                paymentsService);
        }));

    it('Method setMinimumPaymentTooltip set minimum payment values for Indonesia WHEN country code is ID', () => {
        // given
        underTest.countryCode = 'ID';
        underTest.countryName = 'Indonesia';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('ID');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_ID);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_ID);
    });

    it('Method setMinimumPaymentTooltip set minimum payment values for Thailand WHEN country code is TH', () => {
        // given
        underTest.countryCode = 'TH';
        underTest.countryName = 'Thailand';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('TH');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_TH);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_TH);
    });

    it('Method setMinimumPaymentTooltip set minimum payment values for Singapore WHEN country code is SG', () => {
        // given
        underTest.countryCode = 'SG';
        underTest.countryName = 'Singapore';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('SG');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_SG);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_SG);
    });

    it('Method setMinimumPaymentTooltip set minimum payment values for Malaysia WHEN country code is MY', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.countryName = 'Malaysia';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('MY');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_MY);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_MY);
    });

    it('Method ngOnInit SHOULD initialize component properties', () => {
        // given
        underTest.accountSettingsTabs = [
            new ItemTab('Profile', 'dashboard/account-settings/publisher-account/show'),
            new ItemTab('Change Password', 'dashboard/account-settings/publisher-account/update-password'),
            new ItemTab('Bank Account', 'dashboard/account-settings/bank-account/edit'),
            new ItemTab('Properties', 'dashboard/account-settings/properties'),
        ];
        underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = false;
        underTest.accountSettingsTabs[PROPERTIES_TAB_INDEX].isRequired = false;
        const currentURL = 'account-settings/bank-account';
        const paymentSummary = {availablePayment: 100};
        spyOn(mockActivatedRoute.url, 'subscribe').and.returnValue(of(currentURL));
        spyOn(mockPaymentsService, 'getPaymentSummary').and.returnValue(of(paymentSummary));
        spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.returnValue(of(true));
        spyOn(mockSiteService.sitesIsEmpty$, 'subscribe').and.returnValue(of(false));
        spyOn(underTest, 'getMinimumPaymentDetails').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getMinimumPaymentDetails).toHaveBeenCalled();
        expect(mockPaymentsService.getPaymentSummary).toHaveBeenCalled();
        expect(underTest.availablePayment).toEqual(paymentSummary.availablePayment);
        expect(mockBankAccountService.bankAccountIsRequired$.subscribe).toHaveBeenCalled();
        expect(underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired).toBeFalsy();
        expect(underTest.accountSettingsTabs[PROPERTIES_TAB_INDEX].isRequired).toBeFalsy();
        expect(mockSiteService.sitesIsEmpty$.subscribe).toHaveBeenCalled();
    });

    it('should calculate and return the correct process percentage', () => {
        // given
        underTest.paymentMinimumAmount = 100;
        underTest.availablePayment = 50;
        const mockElement = {
            animate: jasmine.createSpy('animate')
        };
        spyOn(document, 'getElementsByClassName').and.returnValue([mockElement]);

        // when
        const result = underTest.getProcess();

        // then
        expect(result).toEqual(50);
        expect(mockElement.animate).toHaveBeenCalledWith(
            [
                {width: '0%'},
                {width: '50%'}
            ],
            {
                duration: 500,
                iterations: 1,
                fill: 'forwards'
            }
        );
    });

    it('Method navigateTo SHOULD navigate to list property tab WHEN click Properties Tab', () => {
        // given
        const tab = new ItemTab(AccountTabName.properties, AccountTabPath.properties);
        spyOn(mockRouter, 'navigate');

        // when
        underTest.navigateTo(tab);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([PropertyTabPaths.list], {relativeTo: mockActivatedRoute});
    });

    it('Method navigateTo SHOULD navigate to profile tab WHEN click Profile Tab', () => {
        // given
        const tab = new ItemTab(AccountTabName.profile, AccountTabPath.profile);
        spyOn(mockRouter, 'navigate');

        // when
        underTest.navigateTo(tab);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([AccountTabPath.profile], {relativeTo: mockActivatedRoute});
    });

    it('Method navigateTo SHOULD navigate to change password tab WHEN click Change Password Tab', () => {
        // given
        const tab = new ItemTab(AccountTabName.changePassword, AccountTabPath.changePassword);
        spyOn(mockRouter, 'navigate');

        // when
        underTest.navigateTo(tab);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([AccountTabPath.changePassword], {relativeTo: mockActivatedRoute});
    });

    it('Method navigateTo SHOULD navigate to bank account tab WHEN click Bank Account Tab', () => {
        // given
        const tab = new ItemTab(AccountTabName.bankAccount, AccountTabPath.bankAccount);
        spyOn(mockRouter, 'navigate');

        // when
        underTest.navigateTo(tab);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([AccountTabPath.bankAccount], {relativeTo: mockActivatedRoute});
    });

    it('Method setCurrentTab SHOULD set current tab WHEN current url is publisher-account/show', () => {
        // given
        const currentUrl = 'publisher-account/show';

        // when
        underTest.setCurrentTab(currentUrl);

        // then
        expect(underTest.accountSettingsTabs[0].isCurrentTab).toBeTruthy();
    });

    it('Method setCurrentTab SHOULD set current tab WHEN current url is publisher-account/edit', () => {
        // given
        const currentUrl = 'publisher-account/edit';

        // when
        underTest.setCurrentTab(currentUrl);

        // then
        expect(underTest.accountSettingsTabs[0].isCurrentTab).toBeTruthy();
    });

    it('Method setCurrentTab SHOULD set current tab WHEN current url is update-password', () => {
        // given
        const currentUrl = 'update-password';

        // when
        underTest.setCurrentTab(currentUrl);

        // then
        expect(underTest.accountSettingsTabs[1].isCurrentTab).toBeTruthy();
    });

    it('Method setCurrentTab SHOULD set current tab WHEN current url is bank-account', () => {
        // given
        const currentUrl = 'bank-account';

        // when
        underTest.setCurrentTab(currentUrl);

        // then
        expect(underTest.accountSettingsTabs[2].isCurrentTab).toBeTruthy();
    });

    it('Method setCurrentTab SHOULD set current tab WHEN current url is properties', () => {
        // given
        const currentUrl = 'properties';

        // when
        underTest.setCurrentTab(currentUrl);

        // then
        expect(underTest.accountSettingsTabs[3].isCurrentTab).toBeTruthy();
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Indonesia (ID) When country code is ID', () => {
        // given
        underTest.countryCode = 'ID';
        underTest.countryName = 'Indonesia';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('ID');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_ID);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_ID);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Thailand (TH) When country code is TH', () => {
        // given
        underTest.countryCode = 'TH';
        underTest.countryName = 'Thailand';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('TH');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_TH);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_TH);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Singapore (SG) When country code is SG', () => {
        // given
        underTest.countryCode = 'SG';
        underTest.countryName = 'Singapore';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('SG');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_SG);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_SG);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Malaysia (MY) When country code is MY', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.countryName = 'Malaysia';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('MY');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_MY);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_MY);
    });

    it('Method getMinimumPaymentDetails SHOULD set publisherCurrency and paymentMinimumAmount WHEN called', () => {
        // given
        underTest.minInternal = '';
        underTest.minInternational = '';
        underTest.publisherCurrency = '';
        underTest.paymentMinimumAmount = 0;
        const minimumPaymentDetails = {
            currency: 'IDR',
            minimumAmount: 100
        };
        spyOn(mockCountryService, 'getMinimumPaymentDetails').and.returnValue(of(minimumPaymentDetails));

        // when
        underTest.getMinimumPaymentDetails();

        // then
        expect(underTest.publisherCurrency).toEqual(minimumPaymentDetails.currency);
        expect(underTest.paymentMinimumAmount).toEqual(minimumPaymentDetails.minimumAmount);
    });

    it('Method getMinimumPaymentDetails SHOULD set countryCode and countryName WHEN called', () => {
        // given
        underTest.countryCode = '';
        underTest.countryName = '';
        const countries = [{
            code: 'ID',
            name: 'Indonesia'
        }];
        spyOn(mockCountryService, 'getCountries').and.returnValue(of(countries));

        // when
        underTest.getMinimumPaymentDetails();

        // then
        expect(underTest.countryCode).toEqual(countries[0].code);
        expect(underTest.countryName).toEqual(countries[0].name);
    });
});

import {inject, TestBed} from '@angular/core/testing';
import {AccountSettingsComponent} from '../../../app/dashboard/account-settings/account-settings.component';
import {TranslateService} from "@ngx-translate/core";
import {ActivatedRoute, Router} from "@angular/router";
import {
    AccountTabName,
    AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    BankAccountService,
    CountryService,
    ItemTab,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    PaymentsService,
    PROPERTIES_TAB_INDEX,
    PropertyTabPaths,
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

    it('Method ngOnInit SHOULD initialize component properties WHEN called', () => {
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

    it('Method getProcess SHOULD calculate and return the correct process percentage WHEN called', () => {
        // given
        underTest.paymentMinimumAmount = 100;
        underTest.availablePayment = 50;

        // when
        const result = underTest.getProcess();

        // then
        expect(result).toEqual(50);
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

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Malaysia (MY) WHEN publisher currency is MYR', () => {
        // given
        underTest.publisherCurrency = 'MYR';
        underTest.minimumInternalPayment = 0;
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('MYR');

        // then
        expect(underTest.minimumInternalPayment).toEqual(MinimumPayment.MY);
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.MY_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_MY);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Singapore (SG) WHEN publisher currency is SGD', () => {
        // given
        underTest.publisherCurrency = 'SGD';
        underTest.minimumInternalPayment = 0;
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('SGD');

        // then
        expect(underTest.minimumInternalPayment).toEqual(MinimumPayment.SG);
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.SG_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_SG);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Thailand (TH) WHEN publisher currency is THB', () => {
        // given
        underTest.publisherCurrency = 'THB';
        underTest.minimumInternalPayment = 0;
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('THB');

        // then
        expect(underTest.minimumInternalPayment).toEqual(MinimumPayment.TH);
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.TH_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_TH);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Indonesia (ID) WHEN publisher currency is IDR', () => {
        // given
        underTest.publisherCurrency = 'IDR';
        underTest.minimumInternalPayment = 0;
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('IDR');

        // then
        expect(underTest.minimumInternalPayment).toEqual(MinimumPayment.ID);
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.ID_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_ID);
    });

    it('Method getMinimumPaymentDetails SHOULD set publisherCurrency and paymentMinimumAmount WHEN called', () => {
        // given
        underTest.minimumInternalPayment = 0;
        underTest.minimumInternationalPayment = 0;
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
});

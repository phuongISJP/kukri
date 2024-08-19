import { inject, TestBed } from '@angular/core/testing';
import { AccountSettingsComponent } from '../../../app/dashboard/account-settings/account-settings.component';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    AccountChecking,
    AccountTabName,
    AccountTabPath,
    BANK_ACCOUNT_TAB_INDEX,
    CountryService,
    ItemTab,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    PagesService,
    PaymentsService,
    PropertyTabPaths,
    SiteService
} from '../../../app';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../app/store/app.state';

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
        return of( { availablePayment: 100 } );
    }
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockStore {
    select() {
        return Observable.of(null);
    }
}

describe( 'AccountSettingsComponent Test', () => {
    let underTest: AccountSettingsComponent;
    const mockTranslateService = new MockTranslateService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    const mockPagesService = new MockPagesService();
    const mockStore = new MockStore( );
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PaymentsService, useValue: mockPaymentsService },
                { provide: PagesService, useValue: mockPagesService },
                { provide: Store, useValue: mockStore }
            ]
        } );
    } );

    beforeEach( inject( [TranslateService, Router, ActivatedRoute, SiteService, CountryService, PaymentsService, PagesService, Store],
        (
            translateService: TranslateService,
            router: Router,
            activatedRoute: ActivatedRoute,
            siteService: SiteService,
            countryService: CountryService,
            paymentsService: PaymentsService,
            pagesService: PagesService,
            store: Store<AppState>
        ) => {
            underTest = new AccountSettingsComponent(
                translateService,
                router,
                activatedRoute,
                siteService,
                countryService,
                paymentsService,
                pagesService,
                store
            );
            mockPagesService.pageTitle.next( 'Account Settings' );
        } ) );

    it('Method ngOnInit SHOULD initialize component properties WHEN called', () => {
        // given
        underTest.accountSettingsTabs = [
            new ItemTab('Profile', 'dashboard/account-settings/publisher-account/show'),
            new ItemTab('Change Password', 'dashboard/account-settings/publisher-account/update-password'),
            new ItemTab('Bank Account', 'dashboard/account-settings/bank-account/edit'),
            new ItemTab('Properties', 'dashboard/account-settings/properties'),
        ];
        const accountSettingChecking: AccountChecking = {
            isBankAccountValid: true,
            isPropertiesValid: true,
        };
        underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = !accountSettingChecking.isBankAccountValid;
        const currentURL = 'account-settings/bank-account';
        const paymentSummary = {availablePayment: 100};
        spyOn(mockActivatedRoute.url, 'subscribe').and.returnValue(of(currentURL));
        spyOn(mockPaymentsService, 'getPaymentSummary').and.returnValue(of(paymentSummary));
        mockStore.select = jasmine.createSpy('select').and.returnValue(of(accountSettingChecking));
        spyOn(underTest, 'getMinimumPaymentDetails').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(underTest.getMinimumPaymentDetails).toHaveBeenCalled();
        expect(mockPaymentsService.getPaymentSummary).toHaveBeenCalled();
        expect(underTest.availablePayment).toEqual(paymentSummary.availablePayment);
        expect(underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired).toBeFalsy();
    });

    it('Method getProcess SHOULD calculate and return the correct process percentage WHEN called', () => {
        // given
        underTest.paymentMinimumAmount = 100;
        underTest.availablePayment = 50;

        // when
        const actual = underTest.getProcess();

        // then
        expect(actual).toEqual(50);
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

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Malaysia WHEN publisher currency is MYR', () => {
        // given
        underTest.publisherCurrency = 'MYR';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('MYR');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.MY_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_MY);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Singapore WHEN publisher currency is SGD', () => {
        // given
        underTest.publisherCurrency = 'SGD';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('SGD');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.SG_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_SG);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Thailand WHEN publisher currency is THB', () => {
        // given
        underTest.publisherCurrency = 'THB';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('THB');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.TH_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_TH);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Indonesia WHEN publisher currency is IDR', () => {
        // given
        underTest.publisherCurrency = 'IDR';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('IDR');

        // then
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

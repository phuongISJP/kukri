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
    navigate( ...params: any ) {
        return of( null );
    }
}

class MockActivatedRoute {
    url = of( '' );
}

class MockSiteService {
    sitesIsEmpty$ = of( false );
}

class MockCountryService {
    getMinimumPaymentDetails() {
        return of( {} );
    }
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockStore {
    select() {
        return Observable.of( null );
    }
}

describe( 'AccountSettingsComponent Test', () => {
    let underTest: AccountSettingsComponent;
    const mockTranslateService = new MockTranslateService();
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCountryService = new MockCountryService();
    const mockPagesService = new MockPagesService();
    const mockStore = new MockStore();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PagesService, useValue: mockPagesService },
                { provide: Store, useValue: mockStore }
            ]
        } );
    } );

    beforeEach( inject( [TranslateService, Router, ActivatedRoute, SiteService, CountryService, PagesService, Store],
        (
            translateService: TranslateService,
            router: Router,
            activatedRoute: ActivatedRoute,
            siteService: SiteService,
            countryService: CountryService,
            pagesService: PagesService,
            store: Store<AppState>
        ) => {
            underTest = new AccountSettingsComponent(
                translateService,
                router,
                activatedRoute,
                siteService,
                countryService,
                pagesService,
                store
            );
            mockPagesService.pageTitle.next( 'Account Settings' );
        } ) );

    it( 'Method ngOnInit SHOULD initialize component properties WHEN called', () => {
        // given
        underTest.accountSettingsTabs = [
            new ItemTab( 'Profile', 'dashboard/account-settings/publisher-account/show' ),
            new ItemTab( 'Bank Account', 'dashboard/account-settings/bank-account/edit' ),
            new ItemTab( 'Properties', 'dashboard/account-settings/properties' ),
        ];
        const accountSettingChecking: AccountChecking = {
            isBankAccountValid: true,
            isPropertiesValid: true,
        };
        underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired = !accountSettingChecking.isBankAccountValid;
        const currentURL = 'account-settings/bank-account';
        spyOn( mockActivatedRoute.url, 'subscribe' ).and.returnValue( of( currentURL ) );
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( accountSettingChecking ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.accountSettingsTabs[BANK_ACCOUNT_TAB_INDEX].isRequired ).toBeFalsy();
    } );

    it( 'Method navigateTo SHOULD navigate to list property tab WHEN click Properties Tab', () => {
        // given
        const tab = new ItemTab( AccountTabName.properties, AccountTabPath.properties );
        spyOn( mockRouter, 'navigate' );

        // when
        underTest.navigateTo( tab );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [PropertyTabPaths.list], { relativeTo: mockActivatedRoute } );
    } );

    it( 'Method navigateTo SHOULD navigate to profile tab WHEN click Profile Tab', () => {
        // given
        const tab = new ItemTab( AccountTabName.profile, AccountTabPath.profile );
        spyOn( mockRouter, 'navigate' );

        // when
        underTest.navigateTo( tab );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.profile], { relativeTo: mockActivatedRoute } );
    } );

    it( 'Method navigateTo SHOULD navigate to bank account tab WHEN click Bank Account Tab', () => {
        // given
        const tab = new ItemTab( AccountTabName.bankAccount, AccountTabPath.bankAccount );
        spyOn( mockRouter, 'navigate' );

        // when
        underTest.navigateTo( tab );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [AccountTabPath.bankAccount], { relativeTo: mockActivatedRoute } );
    } );

    it( 'Method setCurrentTab SHOULD set current tab WHEN current url is publisher-account', () => {
        // given
        const currentUrl = 'publisher-account';

        // when
        underTest.setCurrentTab( currentUrl );

        // then
        expect( underTest.accountSettingsTabs[0].isCurrentTab ).toBeTruthy();
    } );

    it( 'Method setCurrentTab SHOULD set current tab WHEN current url is bank-account', () => {
        // given
        const currentUrl = 'bank-account';

        // when
        underTest.setCurrentTab( currentUrl );

        // then
        expect( underTest.accountSettingsTabs[1].isCurrentTab ).toBeTruthy();
    } );

    it( 'Method setCurrentTab SHOULD set current tab WHEN current url is properties', () => {
        // given
        const currentUrl = 'properties';

        // when
        underTest.setCurrentTab( currentUrl );

        // then
        expect( underTest.accountSettingsTabs[2].isCurrentTab ).toBeTruthy();
    } );
} );

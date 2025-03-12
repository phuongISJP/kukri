import { HeaderAccountMenuComponent } from '../../../../app';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AppState } from '../../../../app/store/app.state';
import { detectDeviceType } from '../../../../app/store/actions/devices.actions';
import {
    checkIsLegacyPublisherIdentificationDataEnabled
} from '../../../../app/store/actions/country.actions';
import {
    loadAccountDetails,
    loadAccountSettingChecking
} from '../../../../app/store/actions/account.actions';

class MockStore {
    dispatch() {
    }

    select(): Observable<any> {
        return of( null );
    }
}

describe( 'HeaderAccountMenuComponent Test', () => {

    let underTest: HeaderAccountMenuComponent;
    const mockStore = new MockStore();
    const mockRouter = jasmine.createSpyObj( 'Router', ['navigate'] );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Store, useValue: mockStore },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [Store, Router],
        ( store: Store<AppState>, router: Router ) => {
            underTest = new HeaderAccountMenuComponent( store, router );
        } ) );

    it( 'Method ngOnInit SHOULD dispatch loadAccountSettingChecking action WHEN called', () => {
        // given
        spyOn( mockStore, 'dispatch' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountSettingChecking() );
    } );

    it( 'Method ngOnInit SHOULD dispatch loadAccountDetails action', () => {
        // given
        spyOn( mockStore, 'dispatch' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( loadAccountDetails() );
    } );

    it( 'Method ngOnInit SHOULD dispatch checkIsLegacyPublisherIdentificationDataEnabled action WHEN called', () => {
        // given
        spyOn( mockStore, 'dispatch' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( checkIsLegacyPublisherIdentificationDataEnabled() );
    } );

    it( 'Method ngOnInit SHOULD dispatch detectDeviceType action', () => {
        // given
        spyOn( mockStore, 'dispatch' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalledWith( detectDeviceType() );
    } );

    it( 'Method ngOnInit SHOULD set isBankAccountRequired to true when isBankAccountValid is false WHEN called', () => {
        // given
        underTest.isBankAccountRequired = false;
        const response = { isBankAccountValid: false };
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.isBankAccountRequired ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set isBankAccountRequired to false when isBankAccountValid is true WHEN called', () => {
        // given
        underTest.isBankAccountRequired = false;
        const response = { isBankAccountValid: true };
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.isBankAccountRequired ).toBeFalsy();
    } );

    it( 'Method ngOnInit SHOULD set email and name from accountDetails WHEN called', () => {
        // given
        underTest.account = {};
        const response = { accountDetails: { email: 'test@example.com', firstName: 'John' } };
        spyOn( mockStore, 'select' ).and.returnValue( of( response ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.account ).toEqual( response.accountDetails );
        expect( underTest.email ).toBe( 'test@example.com' );
        expect( underTest.name ).toBe( 'John' );
        expect( underTest.firstLetter ).toBe( 'J' );
    } );

    it('Method ngOnInit SHOULD handle null account object WHEN call selectAccountDetails', () => {
        spyOn(mockStore, 'select').and.returnValue(of(null));

        underTest.ngOnInit();

        expect(underTest.isBankAccountRequired).toBeFalsy();
        expect(underTest.email).toBeUndefined();
        expect(underTest.name).toBeUndefined();
        expect(underTest.firstLetter).toBeUndefined();
    });

    it('Method ngOnInit SHOULD handle null response WHEN call selectAccountSettingChecking', () => {
        // given
        spyOn(mockStore, 'select').and.returnValue(of(null));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isBankAccountRequired).toBeFalsy();
    });

    it( 'Method openMenu SHOULD emit true WHEN window width is less than 768', () => {
        // given
        spyOn( underTest.openAccountMenu, 'emit' ).and.stub();
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 767 );

        // when
        underTest.openMenu();

        // then
        expect( underTest.openAccountMenu.emit ).toHaveBeenCalledWith( true );
    } );

    it( 'Method openMenu SHOULD not emit WHEN window width is 768 or more', () => {
        // given
        spyOn( underTest.openAccountMenu, 'emit' );
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 768 );

        // when
        underTest.openMenu();

        // then
        expect( underTest.openAccountMenu.emit ).not.toHaveBeenCalled();
    } );

    it( 'Method logout SHOULD navigate to sign-in page WHEN called', () => {
        // when
        underTest.logout();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/sign-in'] );
    } );
} );

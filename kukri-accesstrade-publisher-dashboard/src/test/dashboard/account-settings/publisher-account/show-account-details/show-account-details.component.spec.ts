import { inject, TestBed } from '@angular/core/testing';
import { CorporateAccount, CountryService, IndividualAccount } from '../../../../../app';
import { Observable, of } from 'rxjs';
import {
    ShowAccountDetailsComponent,
    UpdateCorporateAccountComponent,
    UpdateIndividualAccountComponent
} from '../../../../../app/dashboard/account-settings';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import { MatDialog } from '@angular/material/dialog';

class MockCountryService {
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return Observable.of( null );
    }
}

class MockStore {
    select() {
        return Observable.of( null );
    }
}

class MockMatDialog {
    open() {
    }
}

describe( 'ShowAccountDetailsComponent Test', () => {
    let underTest: ShowAccountDetailsComponent;
    const mockCountryService = new MockCountryService();
    const mockStore = new MockStore();
    const mockMatDialog = new MockMatDialog();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: Store, useValue: mockStore },
                { provide: MatDialog, useValue: mockMatDialog }
            ]
        } );
    } );

    beforeEach( inject( [CountryService, Store, MatDialog],
        ( countryService: CountryService, store: Store<AppState>, dialog: MatDialog ) => {
            underTest = new ShowAccountDetailsComponent( countryService, store, dialog );
        } ) );

    it( 'Method ngOnInit SHOULD set isMobile based on deviceType from store', () => {
        // given
        const deviceType = { isMobile: true };
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( deviceType ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isMobile ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set individual account data and full address WHEN isIndividualAccount is true', () => {
        // given
        const accountDetails = {
            address: '123 Main St',
            province: 'CA',
            city: 'Los Angeles',
            zipCode: '90001',
            firstName: 'John',
            lastName: 'Doe'
        } as IndividualAccount;
        const isIndividualAccount = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( { accountDetails, isIndividualAccount } ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isIndividual ).toBeTruthy();
        expect( underTest.individual ).toEqual( accountDetails );
        expect( underTest.fullAddress ).toBe( '123 Main St, CA, Los Angeles, 90001' );
        expect( underTest.fullName ).toBe( 'John Doe' );
    } );

    it( 'Method ngOnInit SHOULD set corporate account data and full address WHEN isIndividualAccount is false', () => {
        // given
        const accountDetails = {
            address: '456 Corporate Blvd',
            province: 'NY',
            city: 'New York',
            zipCode: '10001',
            contactFirstName: 'Jane',
            contactLastName: 'Smith'
        } as CorporateAccount;
        const isIndividualAccount = false;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( { accountDetails, isIndividualAccount } ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isIndividual ).toBeFalsy();
        expect( underTest.corporate ).toEqual( accountDetails );
        expect( underTest.fullAddress ).toBe( '456 Corporate Blvd, NY, New York, 10001' );
        expect( underTest.fullName ).toBe( 'Jane Smith' );
    } );

    it( 'Method ngOnInit SHOULD set isLoading based on selectGetAccountLoading from store', () => {
        // given
        const loading = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( loading ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set isFailed based on selectAccountError from store', () => {
        // given
        const error = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( error ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set isLegacyPublisherIdentificationDataEnabled based on selectIsLegacyPublisherIdentificationDataEnabled from store', () => {
        // given
        const enabled = true;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( enabled ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLegacyPublisherIdentificationDataEnabled ).toBeTruthy();
    } );

    it( 'Method openEditAccountDialog SHOULD open UpdateIndividualAccountComponent with correct config WHEN isIndividual is true', () => {
        // given
        underTest.isIndividual = true;
        underTest.isMobile = true;
        const dialogSpy = spyOn( mockMatDialog, 'open' );

        // when
        underTest.openEditAccountDialog();

        // then
        expect( dialogSpy ).toHaveBeenCalledWith( UpdateIndividualAccountComponent, jasmine.objectContaining( {
            data: { ...underTest.individual },
            width: '640px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog'
        } ) );
    } );

    it( 'Method openEditAccountDialog SHOULD open UpdateCorporateAccountComponent with correct config WHEN isIndividual is false', () => {
        // given
        underTest.isIndividual = false;
        underTest.isMobile = true;
        const dialogSpy = spyOn( mockMatDialog, 'open' );

        // when
        underTest.openEditAccountDialog();

        // then
        expect( dialogSpy ).toHaveBeenCalledWith( UpdateCorporateAccountComponent, jasmine.objectContaining( {
            data: { ...underTest.corporate },
            width: '640px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog'
        } ) );
    } );
} );

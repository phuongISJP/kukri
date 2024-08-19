import { inject, TestBed } from '@angular/core/testing';
import { CorporateAccount, CountryService, IndividualAccount } from '../../../../../app';
import { Observable } from 'rxjs';
import {
    ShowAccountDetailsComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/show-account-details/show-account-details.component';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';

class MockCountryService {
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return Observable.of(null);
    }
}

class MockStore {
    select() {
        return Observable.of(null);
    }
}

describe( 'ShowAccountDetailsComponent Test', () => {
    let underTest: ShowAccountDetailsComponent;
    const mockCountryService = new MockCountryService();
    const mockStore = new MockStore();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: Store, useValue: mockStore },
            ]
        } );
    } );

    beforeEach( inject( [CountryService, Store],
        ( countryService: CountryService, store: Store<AppState>) => {
            underTest = new ShowAccountDetailsComponent( countryService, store );
        } ) );

    it( 'Method ngOnInit SHOULD set individual account data WHEN publisher is account type Individual', () => {
        // given
        const individualAccount = new IndividualAccount();
        individualAccount.accountType = 'INDIVIDUAL';
        mockStore.select = jasmine.createSpy('select').and.returnValue( Observable.of(individualAccount) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.individual ).toEqual( individualAccount );
        expect( underTest.accountType ).toEqual( individualAccount.accountType );
        expect(underTest.isIndividual).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set cooperate account data WHEN publisher is account type Cooperate', () => {
        // given
        const corporateAccount = new CorporateAccount();
        corporateAccount.accountType = 'LOCAL_COMPANY';
        mockStore.select = jasmine.createSpy('select').and.returnValue( Observable.of(corporateAccount) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.corporate ).toEqual( corporateAccount );
        expect( underTest.accountType ).toEqual( corporateAccount.accountType );
        expect(underTest.isIndividual).toBeFalsy();
    } );
} );

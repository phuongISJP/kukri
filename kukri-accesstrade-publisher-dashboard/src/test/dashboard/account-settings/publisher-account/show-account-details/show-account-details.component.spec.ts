import { TestBed, inject } from '@angular/core/testing';
import {
    PublisherAccountService,
    CountryService,
    IndividualAccount, CorporateAccount
} from '../../../../../app';
import { Observable } from 'rxjs';
import {
    ShowAccountDetailsComponent
} from '../../../../../app/dashboard/account-settings/publisher-account/show-account-details/show-account-details.component';

class MockPublisherAccountService {
    getAccount(): Observable<any> {
        return Observable.of(null);
    }
}

class MockCountryService {
    isLegacyPublisherIdentificationDataEnabled(): Observable<boolean> {
        return Observable.of(null);
    }
}

describe( 'ShowAccountDetailsComponent Test', () => {
    let underTest: ShowAccountDetailsComponent;
    const mockCountryService = new MockCountryService();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [PublisherAccountService, CountryService],
        ( publisherAccountService: PublisherAccountService, countryService: CountryService) => {
            underTest = new ShowAccountDetailsComponent( publisherAccountService, countryService );
        } ) );

    it( 'Method ngOnInit SHOULD set individual account data WHEN publisher is account type Individual', () => {
        // given
        const individualAccount = new IndividualAccount();
        individualAccount.accountType = 'INDIVIDUAL';
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of(individualAccount) );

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
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of(corporateAccount) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.corporate ).toEqual( corporateAccount );
        expect( underTest.accountType ).toEqual( corporateAccount.accountType );
        expect(underTest.isIndividual).toBeFalsy();
    } );
} );

import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    BankAccountInfoComponent,
    BankAccountService,
    PublisherAccountService,
    BankAccount,
    Account,
    CountryService
} from '../../../app';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

export class MockLocation {
    back(): void { }
};

class MockPublisherAccountService {
    getAccount(): Observable<any> { return null };
    generateSingleSignOnKey(): Observable<String> {
        return null;
    }
};

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> { return null };
};

class MockCountryService {
    getPublisherCountryCode() {}
}

describe('BankAccountInfoComponent', () => {
    let underTest: BankAccountInfoComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockBankAccountService = new MockBankAccountService();
    const mockCountryService: MockCountryService = new MockCountryService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService }
           ]
         });
    });
 
    beforeEach( inject( [BankAccountService, PublisherAccountService, CountryService],
            (bankAccountService: BankAccountService, publisherAccountService: PublisherAccountService, countryService: CountryService) => {
        underTest = new BankAccountInfoComponent(bankAccountService, publisherAccountService, countryService);
    } ) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedAccount = initAccount();
        const expectedBankAccount = initBankAccount();
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of( expectedAccount ) );
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( underTest, 'generateSuperLoginLinks' ).and.stub();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.account ).toEqual( expectedAccount );
        expect( underTest.bankAccount ).toEqual( expectedBankAccount );
        expect ( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.generateSuperLoginLinks ).toHaveBeenCalled();
    });

    it( 'Method generateSuperLoginLinks SHOULD set correct data WHEN API call is successful', () => {
        // given
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedCoursesLink = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=courses`;
        const expectedinpageLink = `https://inpage.es/autologin.php?secret=${expectedAes256Secret}`;
        const expectedSuperPointPageLink = `https://superpoint.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&country=sg`;
        spyOn( mockPublisherAccountService, 'generateSingleSignOnKey' ).and.returnValue( Observable.of( expectedAes256Secret ) );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( 'SG' ) );
        spyOn( underTest, 'getSuperPointPageLink' ).and.returnValue( 'https://superpoint.accesstrade.global/autologin.php?secret=' );

        // when
        underTest.generateSuperLoginLinks();

        // then
        expect( underTest.coursesLink ).toEqual( expectedCoursesLink );
        expect( underTest.inpageLink ).toEqual( expectedinpageLink );
        expect( underTest.superPointPageLink ).toEqual( expectedSuperPointPageLink );
    });

    function initAccount(): any {
        const individual = new Account();
        individual.firstName = "first";
        individual.lastName = "last";
        individual.email = "email@gmail.com";
        
        return individual;
    }
    
    function initBankAccount(): BankAccount {
        const bankAccount = new BankAccount();
        bankAccount.bankName = "BII";
        bankAccount.branchName = "cipulir";
        bankAccount.accountType = "SAVING";
        bankAccount.accountHolderName = "iqbal mukmin";
        bankAccount.accountNumber = "47605962945";
        return bankAccount;
    }

});

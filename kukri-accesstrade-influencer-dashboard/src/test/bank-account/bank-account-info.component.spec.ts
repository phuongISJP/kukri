import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { BankAccountInfoComponent } from '../../app/dashboard/bank-account/bank-account-info/bank-account-info.component';
import { BankAccountService, PublisherAccountService, SiteService, LocalStorageService } from '../../app/shared/services';
import { BankAccount, IndividualAccount, Site } from '../../app/shared/models';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

export class MockLocation {
    back(): void { }
};

class MockPublisherAccountService {
    getAccount(): Observable<any> { return null };
};

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> { return null };
};

class MockSiteService {
    getSite(): Observable<Site> { return null };
};

class MockLocalStorageService {
    getNumberItem(): string { return null };
};
describe('BankAccountInfoComponent', () => {
    let underTest: BankAccountInfoComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockBankAccountService = new MockBankAccountService();
    const mockSiteService = new MockSiteService();
    const mockLocalStorageService = new MockLocalStorageService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
           ]
         });
    });
 
    beforeEach( inject( [BankAccountService, PublisherAccountService, SiteService, LocalStorageService],
            (bankAccountService: BankAccountService, publisherAccountService: PublisherAccountService, siteService: SiteService, localStorageService: LocalStorageService) => {
        underTest = new BankAccountInfoComponent(bankAccountService, publisherAccountService, siteService, localStorageService);
    } ) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedAccount = initIndividual();
        const expectedBankAccount = initBankAccount();
        const expectedSite = initSite();
        const siteId = 2;
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of( expectedAccount ) );
        spyOn( mockLocalStorageService, 'getNumberItem' ).and.returnValue( siteId );
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( expectedSite ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.site ).toEqual( expectedSite );
        expect( underTest.account ).toEqual( expectedAccount );
        expect( underTest.bankAccount ).toEqual( expectedBankAccount );
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    });
    
    function initIndividual(): any {
        const individual = new IndividualAccount();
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

    function initSite(): Site {
        const site = new Site();
        site.url = "lazada.vn";
        return site ;
    }
});

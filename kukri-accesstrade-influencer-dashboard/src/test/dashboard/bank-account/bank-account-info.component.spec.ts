import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { BankAccountInfoComponent } from '../../../app/dashboard/bank-account/bank-account-info/bank-account-info.component';
import { BankAccountService, PublisherAccountService } from '../../../app/shared/services';
import { BankAccount, Account } from '../../../app/shared/models';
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

describe('BankAccountInfoComponent', () => {
    let underTest: BankAccountInfoComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockBankAccountService = new MockBankAccountService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
           ]
         });
    });
 
    beforeEach( inject( [BankAccountService, PublisherAccountService],
            (bankAccountService: BankAccountService, publisherAccountService: PublisherAccountService) => {
        underTest = new BankAccountInfoComponent(bankAccountService, publisherAccountService);
    } ) );

    it( 'Method ngOnInit SHOULD set correct product details WHEN API call is successful', () => {
        // given
        const expectedAccount = initAccount();
        const expectedBankAccount = initBankAccount();
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( Observable.of( expectedAccount ) );
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.account ).toEqual( expectedAccount );
        expect( underTest.bankAccount ).toEqual( expectedBankAccount );
        expect ( underTest.hideLoader ).toHaveBeenCalled();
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

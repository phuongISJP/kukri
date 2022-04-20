import { TestBed, inject } from '@angular/core/testing';
import { Observable} from 'rxjs';
import {
    BankAccountService,
    BankAccount,
    Item
} from '../../../app';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { BankAccountFormComponent } from 'src/app/dashboard/bank-account/bank-account-form/bank-account-form.component';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { };
};

export class MockBankAccountService {
    getBankAccount(): Observable<BankAccount> { return null };
    listBank(): Observable<Item<string>[]>{ return null};
    updateBankAccount(): Observable<boolean> { return null };
};

describe('BankAccountFormComponent', () => {
    let underTest: BankAccountFormComponent;
    const mockRouter: MockRouter = new MockRouter();
    const mockBankAccountService = new MockBankAccountService();
    
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: Router, useValue: mockRouter },
           ]
         });
    });
 
    beforeEach( inject( [BankAccountService, Router],
            (bankAccountService: BankAccountService, router: Router) => {
        underTest = new BankAccountFormComponent(bankAccountService, router);
    } ) );

    it( 'Method ngOnInit SHOULD return data correctly WHEN API call is successful', () => {
        // given
        const expectedBankAccount = initBankAccount();
        const expectedListBank = initBankSelector();
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( expectedListBank ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.bankAccount ).toEqual( expectedBankAccount );
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set selectedBankAccountType and selectedBank WHEN bank and account type are available', () => {
        // given
        const expectedBankAccount = initBankAccount();
        const expectBankSelector = initBankSelector();
        const expectedBank = new Item<string>(expectedBankAccount.bankName,expectedBankAccount.bankId+'');
        const expectedBankAccountType = new Item<string>('SAVINGS', '2');
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of( expectedBankAccount ) );
        spyOn( mockBankAccountService, 'listBank' ).and.returnValue( Observable.of( expectBankSelector ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.selectedBank ).toEqual( expectedBank );
        expect( underTest.selectedBankAccountType ).toEqual( expectedBankAccountType );
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method onBankChanged SHOULD set selectedBank WHEN called with given parametor', () => {
        // given
        const expected = new Item<string>('Bank2', '2');
        const currentBank = new Item<string>('Bank1', '1');
        underTest.selectedBank = currentBank;

        // when
        underTest.onBankChanged(expected);

        // then
        expect( underTest.selectedBank ).toEqual( expected );
    });

    it( 'Method onBankAccountTypeChanged SHOULD set selectedBankAccountType WHEN called with given parameter', () => {
        // given
        const expected = new Item<string>('SAVINGS', '2');
        const currentBankAccountType = new Item<string>('CURRENT', '1');
        underTest.selectedBankAccountType = currentBankAccountType;

        // when
        underTest.onBankAccountTypeChanged(expected);

        // then
        expect( underTest.selectedBankAccountType ).toEqual( expected );
    });

    it( 'Method update SHOULD navigate to bank account details page and hide loader WHEN update API is success', () => {
        // given
        const expectedBankAccount = initBankAccount();
        spyOn( mockBankAccountService, 'updateBankAccount' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/account/bank-account' ]);
    });

    it( 'Method update SHOULD not navigate to bank account details page and hide loader WHEN update API is not success', () => {
        // given
        const expectedBankAccount = initBankAccount();
        spyOn( mockBankAccountService, 'updateBankAccount' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
   
    });

    it( 'Method prepareFormData SHOULD return correct formData WHEN called', () => {
        // given
        const bankAccount = initBankAccount();
        const expected: FormData = new FormData();
        expected.append( '_content', JSON.stringify( bankAccount ) );
        expected.append( '_content_type', 'application/json' );
        underTest.bankAccount = bankAccount;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        // spyOn( underTest, 'back' ).and.stub();

        // when
        const actual = underTest.prepareFormData();

        // then
        expect( actual ).toEqual(expected);
    });

    function initBankAccount(): BankAccount {
        const bankAccount = new BankAccount();
        bankAccount.bankId = 1;
        bankAccount.bankName = "Bank1";
        bankAccount.branchName = "cipulir";
        bankAccount.accountType = "SAVINGS";
        bankAccount.accountHolderName = "iqbal mukmin";
        bankAccount.accountNumber = "47605962945";
        return bankAccount;
    }

    function initBankSelector(): Item<string>[] {
        const bank1 = new Item<string>('Bank1', '1');
        const bank2 = new Item<string>('Bank2', '2');
        const bank3 = new Item<string>('Bank3', '3');
        return [bank1, bank2, bank3];
    }
});


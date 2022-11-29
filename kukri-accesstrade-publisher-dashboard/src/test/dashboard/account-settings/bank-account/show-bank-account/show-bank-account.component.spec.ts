import { TestBed, inject } from '@angular/core/testing';
import {ActivatedRoute, Router} from '@angular/router';
import { ShowBankAccountComponent } from '../../../../../app/dashboard/account-settings/bank-account/show-bank-account/show-bank-account.component';
import { BankAccountService, BankAccount, Currency } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
}

class MockBankAccountService {
    getBankAccount() {
        return null;
    };
    getBankAccountInfo = jasmine.createSpy('getBankAccountInfo');
}

describe( 'ShowBankAccountComponent Test', () => {
    let underTest: ShowBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockRouter = new MockRouter();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: BankAccountService, useValue: mockBankAccountService },
            ]
        } );
    } );

    beforeEach( inject( [Router, BankAccountService],
        ( router: Router, bankAccountService: BankAccountService) => {
            underTest = new ShowBankAccountComponent( router, bankAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD call getBankAccountInfo method WHEN component initial', () => {
        // given
        spyOn( underTest, 'getBankAccountInfo' ).and.stub()

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getBankAccountInfo).toHaveBeenCalled();
    } );

    it( 'Method setData SHOULD not set currency and isOtherBank data method WHEN bank data had not values', () => {
        // given
        const bankAccount = new BankAccount();

        // when
        underTest.setData(bankAccount);

        // then
        expect( underTest.bankAccount ).toBe( bankAccount );
        expect( underTest.currency ).toBe('');
        expect( underTest.isOtherBank ).toBeFalsy();
    } );

    it( 'Method setData SHOULD set currency and isOtherBank WHEN bank data had values', () => {
        // given
        const bankAccount = new BankAccount();
        bankAccount.currency = new Currency("code", "name");
        bankAccount.bankId = -1;

        // when
        underTest.setData(bankAccount);

        // then
        expect( underTest.bankAccount ).toBe( bankAccount );
        expect( underTest.currency ).toBe("code - name");
        expect( underTest.isOtherBank ).toBeTruthy();
    } );
} );

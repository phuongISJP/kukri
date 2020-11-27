import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { ShowBankAccountComponent } from '../../../../../app/dashboard/account-settings/bank-account/show-bank-account/show-bank-account.component';
import { BankAccountService, LocalizationService, BankAccount, Currency } from '../../../../../app';
import { Observable } from 'rxjs';

class MockActivatedRoute {
}

class MockBankAccountService {
    getBankAccount() {};
}

class MockLocalizationService {
    localize() {};
}

describe( 'ShowBankAccountComponent Test', () => {
    let underTest: ShowBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, BankAccountService, LocalizationService],
        ( route: ActivatedRoute, bankAccountService: BankAccountService,
                localizationService: LocalizationService) => {
            underTest = new ShowBankAccountComponent( route, bankAccountService, localizationService );
        } ) );

    it( 'Method ngOnInit SHOULD call setData method WHEN not occurred error', () => {
        // given
        const bankAccount = new BankAccount();
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.of(bankAccount) );
        spyOn( underTest, 'setData' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setData ).toHaveBeenCalledWith( bankAccount );
    } );

    it( 'Method ngOnInit SHOULD not call setData method WHEN occurred error', () => {
        // given
        const bankAccount = new BankAccount();
        spyOn( mockBankAccountService, 'getBankAccount' ).and.returnValue( Observable.throwError("") );
        spyOn( underTest, 'setData' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.setData ).not.toHaveBeenCalled();
    } );

    it( 'Method setData SHOULD not set currency and isOtherBank data method WHEN bank data had not values', () => {
        // given
        const bankAccount = new BankAccount();

        // when
        underTest.setData(bankAccount);

        // then
        expect( underTest.bankAccount ).toBe( bankAccount );
        expect( underTest.currency ).toBe('');
        expect( underTest.isOthersBank ).toBeFalsy();
    } );

    it( 'Method setData SHOULD set currency and isOtherBank WHEN bank data had values', () => {
        // given
        const bankAccount = new BankAccount();
        bankAccount.currency = new Currency("code", "name");
        bankAccount.bankId = -1;
        bankAccount.bankName = "Others";
        spyOn( mockLocalizationService, 'localize' ).and.callFake(data => {
            return `${data}-Test`;
        });

        // when
        underTest.setData(bankAccount);

        // then
        expect( underTest.bankAccount ).toBe( bankAccount );
        expect( underTest.currency ).toBe("code - name");
        expect( underTest.isOthersBank ).toBeTruthy();
        expect( underTest.bankAccount.bankName ).toBe("Others-Test")
    } );
} );

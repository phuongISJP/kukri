import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    ShowBankAccountComponent
} from '../../../../../app/dashboard/account-settings/bank-account/show-bank-account/show-bank-account.component';
import { BankAccount, BankAccountService, Currency } from '../../../../../app';
import { BehaviorSubject, Observable } from 'rxjs';
import { OtpGuard } from '../../../../../app/shared/guards/otp.guard';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../app/store/app.state';

class MockRouter {
    navigate: (path: string) => void;
}

class MockBankAccountService {
    bankAccount : BehaviorSubject<any> = new BehaviorSubject<any>(null);


    getBankAccount() {
        return Observable.of(new BankAccount());
    };

    setBankAccount(bankAccount: any) {
    }

}

class MockOtpGuard {
    isValidOtp: boolean;
    canActivate() {
        return true;
    }
}

class MockStore {
    select() {
        return Observable.of(null);
    }
}

describe('ShowBankAccountComponent Test', () => {
    let underTest: ShowBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockRouter = new MockRouter();
    const mockOtpGuard = new MockOtpGuard();
    const mockStore = new MockStore();
    beforeEach(() => {
        mockRouter.navigate = jasmine.createSpy('navigate');
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: OtpGuard, useValue: mockOtpGuard},
                {provide: Store, useValue: mockStore}
            ]
        });
    });

    beforeEach(inject([Router, BankAccountService, OtpGuard, Store],
        (router: Router, bankAccountService: BankAccountService, otpGuard: OtpGuard, store: Store<AppState>) => {
            underTest = new ShowBankAccountComponent(router, bankAccountService, otpGuard, store);
        }));

    it('Method ngOnInit SHOULD call getBankAccountInfo method WHEN component initial', () => {
        // given
        spyOn(underTest, 'getBankAccountInfo').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getBankAccountInfo).toHaveBeenCalled();
    });

    it('Method setData SHOULD not set currency and isOtherBank data method WHEN bank data had not values', () => {
        // given
        const bankAccount = new BankAccount();

        // when
        underTest.setData(bankAccount);

        // then
        expect(underTest.bankAccount).toBe(bankAccount);
        expect(underTest.currency).toBe('');
        expect(underTest.isOtherBank).toBeFalsy();
    });

    it('Method setData SHOULD set currency and isOtherBank WHEN bank data had values', () => {
        // given
        const bankAccount = new BankAccount();
        bankAccount.currency = new Currency("code", "name");
        bankAccount.bankId = -1;

        // when
        underTest.setData(bankAccount);

        // then
        expect(underTest.bankAccount).toBe(bankAccount);
        expect(underTest.currency).toBe("code - name");
        expect(underTest.isOtherBank).toBeTruthy();
    });

    it('Method getBankAccountInfo SHOULD set data WHEN bankAccountService return data', () => {
        // given
        const bankAccount = new BankAccount();
        const isRequired = false;
        bankAccount.currency = new Currency("code", "name");
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));
        spyOn(mockBankAccountService, 'setBankAccount').and.stub();
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of({isBankAccountValid: true}));

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(mockBankAccountService.setBankAccount).toHaveBeenCalledWith(bankAccount);
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalled();
    });

    it('Method getBankAccountInfo SHOULD navigate to bank-account edit WHEN bank account is missing info', () => {
        // given
        const bankAccount = new BankAccount();
        bankAccount.currency = new Currency("code", "name");
        const isRequired = true;
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of({isBankAccountValid: false}));

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account-settings/bank-account/edit']);
    });

    it('Method getBankAccountInfo SHOULD call handleErrors method WHEN error in API call', () => {
        // given
        const isRequired = true;
        spyOn(underTest, 'handleErrors').and.stub();
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue( Observable.throw( new Error('error') ) );
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of({isBankAccountValid: false}));

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(underTest.handleErrors).toHaveBeenCalled();
    });

    it('Method handleErrors SHOULD set data WHEN bankAccountService return error', () => {
        // given
        const navigatePath = '/dashboard/account-settings/bank-account/otp-verification';
        mockOtpGuard.isValidOtp = false;
        spyOn(mockOtpGuard, 'canActivate').and.stub();

        // when
        underTest.handleErrors();

        // then
        expect(mockOtpGuard.canActivate).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith([navigatePath]);
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method edit SHOULD navigate to bank-account edit WHEN called', () => {
        // given
        const bankAccountEditLink= '/dashboard/account-settings/bank-account/edit';

        // when
        underTest.edit();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([bankAccountEditLink]);
    });

});

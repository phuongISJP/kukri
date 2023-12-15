import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {
    ShowBankAccountComponent
} from '../../../../../app/dashboard/account-settings/bank-account/show-bank-account/show-bank-account.component';
import {BankAccount, BankAccountService, Currency} from '../../../../../app';
import {BehaviorSubject, Observable} from 'rxjs';
import {OtpGuard} from '../../../../../app/shared/guards/otp.guard';

class MockRouter {
    navigate: (path: string) => void;
}

class MockBankAccountService {
    bankAccount : BehaviorSubject<any> = new BehaviorSubject<any>(null);
    bankAccountIsRequired : BehaviorSubject<any> = new BehaviorSubject<any>(null);
    bankAccountIsRequired$ = this.bankAccountIsRequired.asObservable();


    getBankAccount() {
        return Observable.of(new BankAccount());
    };

    setBankAccount(bankAccount: BankAccount) {
        this.bankAccount.next(bankAccount);
    };

    checkBankAccountIsRequired() {
        return true;
    }

    setBankAccountIsRequired(isRequired: boolean) {
        this.bankAccountIsRequired.next(isRequired);
    }
}

class MockOtpGuard {
    isValidOtp: boolean;
    canActivate() {
        return true;
    }
}

describe('ShowBankAccountComponent Test', () => {
    let underTest: ShowBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockRouter = new MockRouter();
    const mockOtpGuard = new MockOtpGuard();
    beforeEach(() => {
        mockRouter.navigate = jasmine.createSpy('navigate');
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: OtpGuard, useValue: mockOtpGuard}
            ]
        });
    });

    beforeEach(inject([Router, BankAccountService, OtpGuard],
        (router: Router, bankAccountService: BankAccountService, otpGuard: OtpGuard) => {
            underTest = new ShowBankAccountComponent(router, bankAccountService, otpGuard);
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
        spyOn(underTest, 'setData').and.stub();
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));
        spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            return callback(isRequired);
        });
        spyOn(mockBankAccountService, 'setBankAccount').withArgs(bankAccount).and.stub();
        spyOn(mockBankAccountService, 'checkBankAccountIsRequired').withArgs(bankAccount).and.returnValue(isRequired);
        spyOn(mockBankAccountService, 'setBankAccountIsRequired').withArgs(isRequired).and.stub();

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockBankAccountService.setBankAccount).toHaveBeenCalledWith(bankAccount)
        expect(mockBankAccountService.checkBankAccountIsRequired).toHaveBeenCalledWith(bankAccount);
        expect(mockBankAccountService.setBankAccountIsRequired).toHaveBeenCalledWith(isRequired);
        expect(underTest.setData).toHaveBeenCalledWith(bankAccount);
        expect(mockBankAccountService.bankAccountIsRequired$.subscribe).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalled();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method getBankAccountInfo SHOULD navigate to bank-account edit WHEN bankAccountService return null', () => {
        // given
        const bankAccount = null;
        const isRequired = true;
        spyOn(underTest, 'setData').and.stub();
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));
        spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            return callback(isRequired);
        });
        spyOn(mockBankAccountService, 'setBankAccount').withArgs(bankAccount).and.stub();

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockBankAccountService.setBankAccount).toHaveBeenCalledWith(bankAccount)
        expect(underTest.setData).toHaveBeenCalledWith(bankAccount);
        expect(mockBankAccountService.bankAccountIsRequired$.subscribe).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account-settings/bank-account/edit']);
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method getBankAccountInfo SHOULD navigate to otp-verification WHEN bankAccountService return error', () => {
        // given
        const isRequired = false;
        underTest.isLoading = true;
        spyOn(underTest, 'setData').and.stub();
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.throw({}));
        spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            return callback(isRequired);
        });
        spyOn(underTest, 'handleErrors').and.stub();

        // when
        underTest.getBankAccountInfo();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(underTest.handleErrors).toHaveBeenCalled();
        expect(mockBankAccountService.bankAccountIsRequired$.subscribe).toHaveBeenCalled();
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

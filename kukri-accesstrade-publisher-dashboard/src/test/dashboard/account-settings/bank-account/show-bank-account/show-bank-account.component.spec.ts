import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {
    ShowBankAccountComponent
} from '../../../../../app/dashboard/account-settings/bank-account/show-bank-account/show-bank-account.component';
import {BankAccount, BankAccountService, Currency} from '../../../../../app';
import {BehaviorSubject, Observable} from 'rxjs';
import {forkJoin} from "rxjs/observable/forkJoin";

class MockRouter {
    navigate: (path: string) => void;
}

class MockBankAccountService {
    bankAccount$ = new BehaviorSubject<BankAccount>(new BankAccount());
    bankAccountIsRequired$ = new BehaviorSubject<boolean>(false);

    getBankAccount() {
        return Observable.of(new BankAccount());
    };

    setBankAccount(bankAccount: BankAccount) {
        this.bankAccount$.next(bankAccount);
    };
}

describe('ShowBankAccountComponent Test', () => {
    let underTest: ShowBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockRouter = new MockRouter();
    beforeEach(() => {
        mockRouter.navigate = jasmine.createSpy('navigate');
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: BankAccountService, useValue: mockBankAccountService},
            ]
        });
    });

    beforeEach(inject([Router, BankAccountService],
        (router: Router, bankAccountService: BankAccountService) => {
            underTest = new ShowBankAccountComponent(router, bankAccountService);
        }));

    it('Method ngOnInit SHOULD call getBankAccountInfo method WHEN component initial', () => {
        // given
        spyOn(underTest, 'getBankAccountInfo').and.stub()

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
        bankAccount.currency = new Currency("code", "name");
        const bankAccount$ = new BehaviorSubject(mockBankAccountService.bankAccount$)
        const isRequired$ = new BehaviorSubject(mockBankAccountService.bankAccountIsRequired$)
        spyOn(underTest, 'setData').and.stub();
        spyOn(forkJoin([bankAccount$, isRequired$]), 'subscribe').and.callFake((callback) => {
            callback([bankAccount, false]);
        }).and.returnValue(Observable.of([bankAccount, false]));
        spyOn(bankAccount$, 'complete').and.stub();
        spyOn(isRequired$, 'complete').and.stub();

        // when
        underTest.getBankAccountInfo();

        // then
        expect(underTest.setData).toHaveBeenCalled();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method getBankAccountInfo SHOULD navigate to bank-account edit WHEN bankAccountService return null', () => {
        // given
        const spyOnBankAccountIsRequired$ = spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(null));
            spyOn(mockBankAccountService, 'setBankAccount').and.stub();
            spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            });

            // when
            underTest.getBankAccountInfo();

            // then
            expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
            expect(mockBankAccountService.setBankAccount).not.toHaveBeenCalled();
            expect(spyOnBankAccountIsRequired$).toHaveBeenCalled();
            expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account-settings/bank-account/edit']);
        });
    });

});
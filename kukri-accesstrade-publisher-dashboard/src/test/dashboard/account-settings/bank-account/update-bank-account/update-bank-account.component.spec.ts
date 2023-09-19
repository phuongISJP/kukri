import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {
    UpdateBankAccountComponent
} from '../../../../../app/dashboard/account-settings/bank-account/update-bank-account/update-bank-account.component';
import {
    BankAccount,
    BankAccountService,
    Currency,
    CurrencyService,
    Item,
    ItemGroup,
    LocalizationService
} from '../../../../../app';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {FormGuard} from "../../../../../app/shared/guards/form.guard";

class MockRouter {
}

class MockBankAccountService {
    bankAccount: BehaviorSubject<BankAccount> = new BehaviorSubject<BankAccount>(new BankAccount());
    bankAccount$ = new Observable<BankAccount>();
    listBank() {
    };
    getBankAccount() {
        return Observable.of(new BankAccount());
    }
}

class MockCurrencyService {
    getAvailableCurrencies() {
    };
}

class MockLocalizationService {
    localize() {
    };
}

class MockFormGuard {
}

describe('UpdateBankAccountComponent Test', () => {
    let underTest: UpdateBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockCurrencyService = new MockCurrencyService();
    const mockLocalizationService = new MockLocalizationService();
    const mockRouter = new MockRouter();
    const mockFormGuard = new MockFormGuard();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: CurrencyService, useValue: mockCurrencyService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: FormGuard, useValue: mockFormGuard}
            ]
        });
    });

    beforeEach(inject([Router, BankAccountService, CurrencyService, LocalizationService],
        (router: Router, bankAccountService: BankAccountService, currencyService: CurrencyService,
         localizationService: LocalizationService, formGuard : FormGuard) => {
            underTest = new UpdateBankAccountComponent(router, bankAccountService, currencyService, localizationService, formGuard);
        }));

    it('Method ngOnInit SHOULD set correct data without selected data WHEN bank account had not data', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
        const currencies: Currency[] = [new Currency("code1", "name1"), new Currency("code2", "name2")]
        // spyOn(mockBankAccountService, 'bankAccount$').and.returnValue(Observable.of(bankAccount));
        const spyBankAccount = mockBankAccountService.bankAccount$ = new Observable<BankAccount>(observer => {
            observer.next(bankAccount);
        });
        spyOn(mockBankAccountService, 'listBank').and.returnValue(Observable.of(banks));
        spyOn(mockCurrencyService, 'getAvailableCurrencies').and.returnValue(Observable.of(currencies));
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(mockLocalizationService, 'localize').and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.bankAccount).toEqual(bankAccount);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup(" ", undefined));
    });

    it('Method ngOnInit SHOULD set correct data with selected data WHEN bank account had data', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency("code1", "name1");
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
        bankAccount.bankId = 2;
        const currencies: Currency[] = [new Currency("code1", "name1"), new Currency("code2", "name2")]
        // spyOn(mockBankAccountService.bankAccount$, 'subscribe').and.returnValue(of(bankAccount));
        const spyBankAccount = mockBankAccountService.bankAccount$ = new Observable<BankAccount>(observer => {
            observer.next(bankAccount);
        });
        spyOn(mockBankAccountService, 'listBank').and.returnValue(Observable.of(banks));
        spyOn(mockCurrencyService, 'getAvailableCurrencies').and.returnValue(Observable.of(currencies));
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(mockLocalizationService, 'localize').and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.bankAccount).toEqual(bankAccount);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup("code1 - name1", "code1"));
        expect(underTest.selectedBank).toEqual(new ItemGroup("name2", 2));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected currrency is not available with currencies ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency("code3", "name3");
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
        bankAccount.bankId = 2;
        const currencies: Currency[] = [new Currency("code1", "name1"), new Currency("code2", "name2")]
        const spyBankAccount = mockBankAccountService.bankAccount$ = new Observable<BankAccount>(observer => {
            observer.next(bankAccount);
        });
        spyOn(mockBankAccountService, 'listBank').and.returnValue(Observable.of(banks));
        spyOn(mockCurrencyService, 'getAvailableCurrencies').and.returnValue(Observable.of(currencies));
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(mockLocalizationService, 'localize').and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup("name2", 2));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected bank is not available with banks ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency("code3", "name3");
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
        bankAccount.bankId = 3;
        const currencies: Currency[] = [new Currency("code1", "name1"), new Currency("code2", "name2")]
        spyOn(mockBankAccountService, 'listBank').and.returnValue(Observable.of(banks));
        const spyBankAccount = mockBankAccountService.bankAccount$ = new Observable<BankAccount>(observer => {
            observer.next(bankAccount);
        });
        spyOn(mockCurrencyService, 'getAvailableCurrencies').and.returnValue(Observable.of(currencies));
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(mockLocalizationService, 'localize').and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected bank account type is not available with bank account types ', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT1";
        const selectedCurrency = new Currency("code3", "name3");
        bankAccount.currency = selectedCurrency;
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
        bankAccount.bankId = 3;
        const currencies: Currency[] = [new Currency("code1", "name1"), new Currency("code2", "name2")]
        const spyBankAccount = mockBankAccountService.bankAccount$ = new Observable<BankAccount>(observer => {
            observer.next(bankAccount);
        });
        spyOn(mockBankAccountService, 'listBank').and.returnValue(Observable.of(banks));
        spyOn(mockCurrencyService, 'getAvailableCurrencies').and.returnValue(Observable.of(currencies));
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(mockLocalizationService, 'localize').and.callFake(data => {
            return data;
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup(" ", undefined));
    });
});

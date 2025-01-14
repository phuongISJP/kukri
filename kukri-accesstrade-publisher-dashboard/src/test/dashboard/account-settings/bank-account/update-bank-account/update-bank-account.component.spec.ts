import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    UpdateBankAccountComponent
} from '../../../../../app/dashboard/account-settings/bank-account/update-bank-account/update-bank-account.component';
import {
    AlertsService,
    BankAccount,
    BankAccountService,
    Currency,
    CurrencyService,
    Item,
    ItemGroup,
    LocalizationService, ProductFeed
} from '../../../../../app';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { NgForm } from '@angular/forms';
import { FormGuard } from '../../../../../app/shared/guards/form.guard';
import { OtpGuard } from '../../../../../app/shared/guards/otp.guard';
import { AppState } from '../../../../../app/store/app.state';
import { Store } from '@ngrx/store';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

class MockRouter {
    navigate(): void {
    };
}

class MockBankAccountService {
    bankAccount: BehaviorSubject<BankAccount> = new BehaviorSubject<BankAccount>(new BankAccount());
    bankAccount$ = this.bankAccount.asObservable();

    getBankAccount() {
        return Observable.of(new BankAccount());
    };

    listBank() {
    };

    updateBankAccount() {
        return Observable.of(true);
    }

    reloadBankAccountAfterUpdate(): void {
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

class MockAlertService {
    showSuccessSimple() {
    }
}

class MockFormGuard {}

class MockOtpGuard {
}

class MockStore {
    dispatch() {}
    select() {
        return Observable.of(null);
    }
}

export class MockMatDialogRef {
    close(): void { }
}

describe('UpdateBankAccountComponent Test', () => {
    let underTest: UpdateBankAccountComponent;
    const mockBankAccountService = new MockBankAccountService();
    const mockCurrencyService = new MockCurrencyService();
    const mockLocalizationService = new MockLocalizationService();
    const mockRouter = new MockRouter();
    const mockAlertService = new MockAlertService();
    const mockFormGuard = new MockFormGuard();
    const mockOtpGuard = new MockOtpGuard();
    const mockStore = new MockStore();
    const mockData = new BankAccount();
    const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: CurrencyService, useValue: mockCurrencyService},
                {provide: LocalizationService, useValue: mockLocalizationService},
                {provide: AlertsService, useValue: mockAlertService},
                {provide: FormGuard, useValue: mockFormGuard},
                {provide: OtpGuard, useValue: mockOtpGuard},
                {provide: Store, useValue: mockStore},
                {provide: MAT_DIALOG_DATA, useValue: mockData},
                {provide: MatDialogRef, useValue: {}}
            ]
        });
    });

    beforeEach(inject([Router, BankAccountService, CurrencyService, LocalizationService, AlertsService, FormGuard, OtpGuard, Store, MAT_DIALOG_DATA, MatDialogRef],
        (router: Router, bankAccountService: BankAccountService, currencyService: CurrencyService,
         localizationService: LocalizationService, alertService: AlertsService, formGuard: FormGuard, otpGuard: OtpGuard, store: Store<AppState>, data: any, dialogRef: MatDialogRef<any>) => {
            data = TestBed.get(MAT_DIALOG_DATA);
            dialogRef = TestBed.get( MatDialogRef );
            dialogRef.close = jasmine.createSpy( 'close' );
            underTest = new UpdateBankAccountComponent(router, bankAccountService, currencyService, localizationService, alertService, formGuard, otpGuard, store, data, dialogRef);
            dialogRef.componentInstance = underTest;
    }));

    it('Method ngOnInit SHOULD set correct data without selected data WHEN bank account had not data', () => {
        // given
        const accountSettingChecking = {
            isBankAccountValid: true,
        }
        const bankAccount: BankAccount = new BankAccount();
        const banks: Item[] = [new Item("name1", 1), new Item("name2", 2)];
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
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of(accountSettingChecking));

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.bankAccountIsRequired).toBeFalsy();
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup(" ", undefined));
    });

    it('Method ngOnInit SHOULD set correct data with selected data WHEN bank account had data', () => {
        // given
        const accountSettingChecking = {
            isBankAccountValid: true,
        }
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const selectedCurrency = new Currency("code1", "name1");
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
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of(accountSettingChecking));


        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.bankAccountIsRequired).toBeFalsy();
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup("code1 - name1", "code1"));
        expect(underTest.selectedBank).toEqual(new ItemGroup("name2", 2));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected currrency is not available with currencies ', () => {
        // given
        const accountSettingChecking = {
            isBankAccountValid: true,
        };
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
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of(accountSettingChecking));

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.bankAccountIsRequired).toBeFalsy();
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup("name2", 2));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected bank is not available with banks ', () => {
        // given
        const accountSettingChecking = {
            isBankAccountValid: true,
        };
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
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of(accountSettingChecking));

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.bankAccountIsRequired).toBeFalsy();
        expect(underTest.banks.length).toBe(2);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup("CURRENT", 1));
    });

    it('Method ngOnInit SHOULD set undefined data WHEN selected bank account type is not available with bank account types ', () => {
        // given
        const accountSettingChecking = {
            isBankAccountValid: true,
        };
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
        mockStore.select = jasmine.createSpy('select').and.returnValue(Observable.of(accountSettingChecking));

        // when
        underTest.ngOnInit();

        // then
        expect(mockStore.select).toHaveBeenCalled();
        expect(spyBankAccount).toEqual(mockBankAccountService.bankAccount$);
        expect(underTest.currencies.length).toBe(2);
        expect(underTest.banks.length).toBe(2);
        expect(underTest.bankAccountIsRequired).toBeFalsy();
        expect(underTest.checkOtherBank).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBank).toEqual(new ItemGroup(" ", undefined));
        expect(underTest.selectedBankAccountType).toEqual(new ItemGroup(" ", undefined));
    });

    it('Method onBankChanged SHOULD set correct data WHEN called', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        const selectedBank = new ItemGroup("name1", 1);
        spyOn(underTest, 'checkOtherBank').and.stub();
        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();

        // when
        underTest.onBankChanged(selectedBank);

        // then
        expect(underTest.editBankAccountForm.form.markAsDirty).toHaveBeenCalled();
        expect(underTest.selectedBank.value).toEqual(selectedBank.value);
        expect(underTest.checkOtherBank).toHaveBeenCalled();
    });

    it('Method onBankAccountTypeChanged SHOULD set correct data WHEN called', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        const selectedBankAccountType = new ItemGroup("CURRENT", 1);
        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();

        // when
        underTest.onBankAccountTypeChanged(selectedBankAccountType);

        // then
        expect(underTest.editBankAccountForm.form.markAsDirty).toHaveBeenCalled();
        expect(underTest.selectedBankAccountType).toEqual(selectedBankAccountType);
    });

    it('Method onCurrencyChanged SHOULD set correct data WHEN called', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        const selectedCurrency = new ItemGroup("Australia Dollar", 'AUD');
        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();

        // when
        underTest.onCurrencyChanged(selectedCurrency);

        // then
        expect(underTest.editBankAccountForm.form.markAsDirty).toHaveBeenCalled();
        expect(underTest.selectedCurrency).toEqual(selectedCurrency);
        expect(underTest.bankAccount.currency).toEqual(new Currency("AUD", "Australia Dollar"));
    });

    it('Method checkOtherBank SHOULD set isOtherBank is true WHEN selectedBank is Other', () => {
        // given
        const otherBank = new ItemGroup("Other", -1);
        underTest.selectedBank = new ItemGroup("Other", -1);

        // when
        underTest.checkOtherBank(underTest.selectedBank);

        // then
        expect(underTest.selectedBank).toEqual(otherBank);
        expect(underTest.isOtherBank).toBeTruthy();
        expect(underTest.bankAccount.bankName).toEqual('');
    });

    it('Method checkOtherBank SHOULD set isOtherBank is false WHEN selectedBank is not Other', () => {
        // given
        const otherBank = new ItemGroup("Other", -1);
        underTest.selectedBank = new ItemGroup("Bank 2", 2);

        // when
        underTest.checkOtherBank(underTest.selectedBank);

        // then
        expect(underTest.selectedBank).not.toEqual(otherBank);
        expect(underTest.isOtherBank).toBeFalsy();
        expect(underTest.bankAccount.bankName).toEqual('Bank 2');
    });

    it('Method update SHOULD set correct data WHEN called', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        underTest.selectedBank = new ItemGroup("Bank 2", 2);
        underTest.selectedBankAccountType = new ItemGroup("CURRENT", 1);
        underTest.selectedCurrency = new ItemGroup("Australia Dollar", 'AUD');
        underTest.bankAccount = new BankAccount();
        underTest.bankAccount.bankId = 2;
        underTest.bankAccount.accountType = "CURRENT";
        underTest.bankAccount.currency = new Currency("AUD", "Australia Dollar");

        const formData = new FormData();
        formData.append("bankId", "2");
        formData.append("bankName", "Bank 2");
        formData.append("accountType", "CURRENT");
        formData.append("currency", "AUD");
        formData.append("accountHolderName", "");
        formData.append("accountNumber", "");
        formData.append("branchName", "");

        const isBankAccountUpdated = true;

        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();
        spyOn(mockBankAccountService, 'updateBankAccount').and.returnValue(of(isBankAccountUpdated));
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockStore, 'dispatch').and.stub();
        spyOn(underTest, 'showSuccessAlert').and.stub();
        mockMatDialogRef.close = jasmine.createSpy('close').and.stub();

        // when
        underTest.update();

        // then
        expect(mockStore.dispatch).toHaveBeenCalled();
        expect(mockBankAccountService.updateBankAccount).toHaveBeenCalledWith(formData);
        expect(underTest.showSuccessAlert).toHaveBeenCalled();
    });

    it('Method update SHOULD set isFailed is true WHEN updateBankAccount is failed', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        underTest.selectedBank = new ItemGroup("Bank 2", 2);
        underTest.selectedBankAccountType = new ItemGroup("CURRENT", 1);
        underTest.selectedCurrency = new ItemGroup("Australia Dollar", 'AUD');
        underTest.bankAccount = new BankAccount();
        underTest.bankAccount.bankId = 2;
        underTest.bankAccount.accountType = "CURRENT";
        underTest.bankAccount.currency = new Currency("AUD", "Australia Dollar");
        const formData = new FormData();
        formData.append("bankId", "2");

        const isBankAccountUpdated = false;
        const navigateLink = ['/dashboard/account-settings/bank-account/show'];
        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();
        spyOn(mockBankAccountService, 'updateBankAccount').and.returnValue(Observable.of(isBankAccountUpdated));
        spyOn(mockRouter, 'navigate').and.stub();
        spyOn(mockBankAccountService, 'reloadBankAccountAfterUpdate').and.stub();
        spyOn(mockStore, 'dispatch').and.stub();
        mockMatDialogRef.close = jasmine.createSpy('close').and.stub();

        // when
        underTest.update();

        // then
        expect(mockBankAccountService.updateBankAccount).toHaveBeenCalledWith(formData);
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(navigateLink);
        expect(mockStore.dispatch).not.toHaveBeenCalled();
        expect(underTest.isFailed).toBeTruthy();
    });

    it('Method confirmCancel SHOULD navigate to target link WHEN confirmed', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        const isConfirmed = true;
        spyOn(underTest.editBankAccountForm.form, 'markAsPristine').and.stub();

        // when
        underTest.confirmCancel(isConfirmed);

        // then
        expect(underTest.editBankAccountForm.form.markAsPristine).toHaveBeenCalled();
    });

    it('Method confirmCancel SHOULD not navigate to target link WHEN unconfirmed', () => {
        // given
        const isConfirmed = false;
        const navigateLink = ['/dashboard/account-settings/bank-account/show'];
        spyOn(mockRouter, 'navigate').and.stub();

        // when
        underTest.confirmCancel(isConfirmed);

        // then
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(navigateLink);
        expect( underTest.isShowCancelConfirmationPopup ).toBeFalsy();
    });

    it('Method canDeactivate SHOULD return true WHEN form is pristine', () => {
        // given
        const targetUrl = '/dashboard/account-settings/bank-account/show';
        underTest.targetUrl = targetUrl;
        underTest.editBankAccountForm = new NgForm([], []);
        underTest.editBankAccountForm.form.markAsPristine();
        spyOn(underTest, 'setTargetUrl').and.stub();

        // when
        const result = underTest.canDeactivate();

        // then
        expect(underTest.setTargetUrl).toHaveBeenCalled();
        expect(underTest.targetUrl).toEqual(targetUrl);
        expect(underTest.editBankAccountForm.form.pristine).toBeTruthy();
        expect(result).toBeTruthy();
    });

    it('Method canDeactivate SHOULD return false WHEN form is dirty', () => {
        // given
        const targetUrl = '/dashboard/account-settings/bank-account/show';
        underTest.targetUrl = targetUrl;
        underTest.editBankAccountForm = new NgForm([], []);
        underTest.editBankAccountForm.form.markAsDirty();
        spyOn(underTest, 'setTargetUrl').and.stub();

        // when
        const result = underTest.canDeactivate();

        // then
        expect(underTest.setTargetUrl).toHaveBeenCalled();
        expect(underTest.targetUrl).toEqual(targetUrl);
        expect(underTest.editBankAccountForm.form.pristine).toBeFalsy();
        expect(result).toBeFalsy();
    });

    it('Method onDomesticBankCodeChanged SHOULD set correct data WHEN called', () => {
        // given
        underTest.editBankAccountForm = new NgForm([], []);
        const selectedDomesticBankCodeType = new ItemGroup("name1", 1);
        spyOn(underTest.editBankAccountForm.form, 'markAsDirty').and.stub();

        // when
        underTest.onDomesticBankCodeChanged(selectedDomesticBankCodeType);

        // then
        expect(underTest.editBankAccountForm.form.markAsDirty).toHaveBeenCalled();
        expect(underTest.selectedDomesticBankCodeType).toEqual(selectedDomesticBankCodeType);
        expect(underTest.hasDomesticBankCode).toBeTruthy();
    });
});

import {ApiService, BankAccount, BankAccountService, Currency, Item, localStorageName} from '../../../../app';
import {inject, TestBed} from '@angular/core/testing';
import {BehaviorSubject, Observable, of} from 'rxjs';

class MockApiService {
    getDataWithOtpToken() {
    }

    getPlainText(): Observable<any> {
        return of(null);
    }

    getData(): Observable<any> {
        return of(null);
    }

    putFormDataWithOtpToken() {

    }

    getOTP() {}

}

describe('BankAccountService Test', () => {
    let underTest: BankAccountService;
    const mockApiService = new MockApiService();
    const mockBankAccountData: BankAccount = {
        bankId: 1,
        bankName: 'bankName',
        branchName: 'branchName',
        accountNumber: 'accountNumber',
        accountHolderName: 'accountHolderName',
        accountType: 'accountType',
        bankPassbookImageName: 'bankPassbookImageName',
        swiftBicCode: 'swiftBicCode',
        currency: new Currency('currencyCode', 'currencyName'),
        zipCode: 'zipCode',
        ifsc: 'ifsc',
        address: 'address',
        domesticBankCode: 'domesticBankCode',
        domesticBankCodeType: 'domesticBankCodeType'
    };

    const mockInvalidBankAccount: BankAccount = {
        bankId: null,
        bankName: null,
        branchName: null,
        accountNumber: null,
        accountHolderName: null,
        accountType: null,
        bankPassbookImageName: null,
        swiftBicCode: null,
        currency: null,
        zipCode: null,
        ifsc: null,
        address: null,
        domesticBankCode: null,
        domesticBankCodeType: null
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: ApiService, useValue: mockApiService}]
        });
    });

    beforeEach(inject([ApiService], (apiService: ApiService) => {
        underTest = new BankAccountService(apiService);
    }));

    it('Method getBankAccount SHOULD return bank account WHEN called', () => {
        // given
        const expected: string = "Bank Account";
        spyOn(mockApiService, 'getDataWithOtpToken').and.returnValue(of("Bank Account"));

        // when
        const actual = underTest.getBankAccount();

        // then
        actual.subscribe(
            value => {
                expect(value.toString()).toBe(expected);
            }
        );
    });

    it('Method reloadBankAccountAfterUpdate SHOULD reload bank account after update successfully', () => {
        // given
        spyOn(underTest, 'getBankAccount').and.returnValue(of(mockBankAccountData));
        spyOn(underTest, 'checkBankAccountIsRequired').and.returnValue(true);
        spyOn(underTest, 'setBankAccount').and.callThrough();
        spyOn(underTest, 'setBankAccountIsRequired').and.callThrough();

        // when
        underTest.reloadBankAccountAfterUpdate();

        // then
        expect(underTest.getBankAccount).toHaveBeenCalled();
        expect(underTest.checkBankAccountIsRequired).toHaveBeenCalledWith(mockBankAccountData);
        underTest.getBankAccount().subscribe(() => {
            expect(underTest.setBankAccount).toHaveBeenCalledWith(mockBankAccountData);
            expect(underTest.setBankAccountIsRequired).toHaveBeenCalledWith(false);
        });
    });

    it('Method updateBankAccount SHOULD update bank account WHEN called', () => {
        // given
        const mockFormData = new FormData();
        const mockOtpToken = 'mockOtpToken';
        spyOn(localStorage, 'getItem').and.returnValue(mockOtpToken);
        spyOn(mockApiService, 'putFormDataWithOtpToken').and.returnValue(of(true));

        // when
        const result$ = underTest.updateBankAccount(mockFormData);

        // then
        expect(localStorage.getItem).toHaveBeenCalledWith(localStorageName.otpToken);
        expect(mockApiService.putFormDataWithOtpToken).toHaveBeenCalledWith('/v1/publishers/me/bankaccount', mockFormData, mockOtpToken);
        result$.subscribe((result) => {
            expect(result).toBe(true);
        });
    });

    it('Method listBank SHOULD work correctly WHEN called', () => {
        // given
        const mockBanksData: Item[] = [new Item('1', 'bank1'), new Item('2', 'bank2')];
        spyOn(mockApiService, 'getData').and.returnValue(of(mockBanksData));

        // when
        const result$ = underTest.listBank();

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith('/v1/banks');
        result$.subscribe((result) => {
            expect(result).toEqual(mockBanksData);
        });
    });

    it('Method requestOtp SHOULD request OTP WHEN called', () => {
        // given
        spyOn(mockApiService, 'getOTP').and.returnValue(of(true));

        // when
        const result$ = underTest.requestOtp();

        // then
        expect(mockApiService.getOTP).toHaveBeenCalledWith('/v1/publishers/me/otp');
        result$.subscribe((result) => {
            expect(result).toBe(true);
        });
    });

    it('Method verifyOtp SHOULD verify OTP WHEN called', () => {
        // given
        const mockOtp = '123456';
        spyOn(mockApiService, 'getData').and.returnValue(of(true));

        // when
        const result$ = underTest.verifyOtp(mockOtp);

        // then
        expect(mockApiService.getData).toHaveBeenCalledWith('/v1/publishers/me/otp/' + mockOtp);
        result$.subscribe((result) => {
            expect(result).toBeDefined();
        });
    });

    it('Method setBankAccount SHOULD set bank account correctly', () => {
        // given
        underTest.initBankAccount = new BehaviorSubject<BankAccount>(null);
        spyOn(underTest.initBankAccount, 'next').and.stub();

        // when
        underTest.setBankAccount(mockBankAccountData);

        // then
        expect(underTest.initBankAccount.next).toHaveBeenCalledWith(mockBankAccountData);
    });

    it('Method setBankAccountIsRequired SHOULD set bank account is required correctly', () => {
        // given
        const mockIsRequired = true;
        underTest.bankAccountIsRequired = new BehaviorSubject<boolean>(false);
        spyOn(underTest.bankAccountIsRequired, 'next').and.stub();

        // when
        underTest.setBankAccountIsRequired(mockIsRequired);

        // then
        expect(underTest.bankAccountIsRequired.next).toHaveBeenCalledWith(mockIsRequired);
    });

    it('Method checkBankAccountIsRequired SHOULD check if bank account is required correctly', () => {

        // when
        const resultValid = underTest.checkBankAccountIsRequired(mockBankAccountData);

        // then
        expect(resultValid).toBeFalsy();
    });

    it('Method checkBankAccountIsRequired SHOULD check if bank account is required correctly', () => {

        // when
        const resultInvalid = underTest.checkBankAccountIsRequired(mockInvalidBankAccount);

        // then
        expect(resultInvalid).toBeTruthy();
    });

});

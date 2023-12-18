import {
    ApiService,
    BankAccount,
    BankAccountService,
    Currency,
    Item,
    localStorageName,
    PublisherAccountService
} from '../../../../app';
import {inject, TestBed} from '@angular/core/testing';
import {BehaviorSubject, Observable, of, throwError} from 'rxjs';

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

class MockPublisherAccountService {
    accountSettingsChecking(): Observable<any> {
        return of({});
    }
}

describe('BankAccountService Test', () => {
    let underTest: BankAccountService;
    const mockApiService = new MockApiService();
    const mockPublisherAccountService = new MockPublisherAccountService();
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

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: ApiService, useValue: mockApiService},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService}
            ]
        });
    });

    beforeEach(inject([ApiService, PublisherAccountService], (apiService: ApiService, publisherAccountService: PublisherAccountService) => {
        underTest = new BankAccountService(apiService, publisherAccountService);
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
        const mockBankAccount = new BankAccount();
        mockBankAccount.bankId = 1;
        mockBankAccount.bankName = 'bankName';
        spyOn(underTest, 'getBankAccount').and.returnValue(of(mockBankAccount));
        spyOn(underTest, 'checkBankAccountIsRequired').and.stub();
        spyOn(underTest, 'setBankAccount').and.stub();

        // when
        underTest.reloadBankAccountAfterUpdate();

        // then
        expect(underTest.getBankAccount).toHaveBeenCalled();
        expect(underTest.checkBankAccountIsRequired).toHaveBeenCalled();
        expect(underTest.setBankAccount).toHaveBeenCalledWith(mockBankAccount);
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

    it('Method checkBankAccountIsRequired SHOULD set correct data WHEN bank account is valid', () => {
        //given
        const checkingResult = {
            isBankAccountValid: true
        };
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(of(checkingResult));
        spyOn(underTest, 'setBankAccountIsRequired').withArgs(false).and.stub();

        // when
        underTest.checkBankAccountIsRequired();

        // then
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(underTest.setBankAccountIsRequired).toHaveBeenCalledWith(false);
    });

    it('Method checkBankAccountIsRequired SHOULD set correct data WHEN bank account is invalid', () => {
        //given
        const checkingResult = {
            isBankAccountValid: false
        };
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(of(checkingResult));
        spyOn(underTest, 'setBankAccountIsRequired').withArgs(true).and.stub();

        // when
        underTest.checkBankAccountIsRequired();

        // then
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(underTest.setBankAccountIsRequired).toHaveBeenCalledWith(true);
    });

    it('Method checkBankAccountIsRequired SHOULD set correct data WHEN call account setting checking error ', () => {
        //given
        const checkingResult = {
            isBankAccountValid: false
        };
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(throwError('error'));
        spyOn(underTest, 'setBankAccountIsRequired').withArgs(true).and.stub();

        // when
        underTest.checkBankAccountIsRequired();

        // then
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(underTest.setBankAccountIsRequired).toHaveBeenCalledWith(true);
    });


});

import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {
    BankAccountService,
    LocalStorageService,
    otpVerificationStep,
    PublisherAccountService
} from '../../../../../app';
import {BehaviorSubject, Observable} from 'rxjs';
import {
    OtpVerificationComponent
} from "../../../../../app/dashboard/account-settings/bank-account/otp-verification/otp-verification.component";
import {OtpGuard} from "../../../../../app/shared/guards/otp.guard";
import {ElementRef} from '@angular/core';

class MockOtpGuard {
    isValidOtp: boolean;
    enteredOtpValue: string;

    canActivate() {
        return true;
    }
}

class MockPublisherAccountService {
    publisherAccount: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    publisherAccount$ = this.publisherAccount.asObservable();
}

class MockBankAccountService {
    requestOtp() {
        return Observable.of();
    }

    setBankAccount(bankAccount: any) {

    }

    verifyOtp(otp: string) {
        return Observable.of();
    }

    getBankAccount() {
        return Observable.of();
    }
}

class MockLocalStorageService {
    setItem(key: string, value: string) {
    }

    getItem(key: string) {

    }
}

describe('OtpVerificationComponent Test', () => {
    let underTest: OtpVerificationComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockOtpGuard = new MockOtpGuard();
    const mockRouter = {
        url: 'otp-verification?step=1', // Đặt URL mock tùy theo trường hợp kiểm tra của bạn
        navigate: jasmine.createSpy('navigate')
    };
    const mockBankAccountService = new MockBankAccountService();
    const mockLocalStorageService = new MockLocalStorageService();


    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter},
                {provide: OtpGuard, useValue: mockOtpGuard},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: LocalStorageService, useValue: mockLocalStorageService}
            ]
        });
    });

    beforeEach(inject([PublisherAccountService, Router, OtpGuard, BankAccountService, LocalStorageService],
        (publisherAccountService: PublisherAccountService, router: Router, otpGuard: OtpGuard, bankAccountService: BankAccountService, localStorageService: LocalStorageService) => {
            underTest = new OtpVerificationComponent(publisherAccountService, router, otpGuard, bankAccountService, localStorageService);
            underTest.inputs = new ElementRef<any>(document.createElement('input'));
        }));

    it('Method ngOnInit SHOULD call method correctly WHEN initial component', () => {
        // given
        const publisherAccount = {
            email: 'test@gmail.com'
        };
        underTest.userEmail = '';
        mockRouter.url = 'otp-verification?step=1';
        underTest.currentStep = otpVerificationStep[0];
        const spyOnPublisherAccount = mockPublisherAccountService.publisherAccount$ = new Observable<any>(observer => {
            observer.next(publisherAccount);
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyOnPublisherAccount).toEqual(mockPublisherAccountService.publisherAccount$);
        expect(underTest.currentStep).toEqual(otpVerificationStep[0]);
    });

    it('Method handleSubmitOtp SHOULD call method correctly WHEN OTP verify success', () => {
        // given
        underTest.inputs.nativeElement.value = ['1', '2', '3', '4', '5', '6'];
        underTest.otpValue = ['1', '2', '3', '4', '5', '6'];
        const response = {otpToken: 'OTPToken'};
        mockOtpGuard.enteredOtpValue = '123456';
        spyOn(mockBankAccountService, 'verifyOtp').and.returnValue(Observable.of(response));
        spyOn(underTest, 'updateStateOnSuccess').and.stub();
        spyOn(underTest, 'setOtpToken').withArgs(response.otpToken).and.stub();
        spyOn(underTest, 'getBankAccount').and.stub();

        // when
        underTest.handleSubmitOtp();

        // then
        expect(mockBankAccountService.verifyOtp).toHaveBeenCalledWith(mockOtpGuard.enteredOtpValue);
        expect(underTest.updateStateOnSuccess).toHaveBeenCalled();
        expect(underTest.setOtpToken).toHaveBeenCalledWith(response.otpToken);
        expect(underTest.getBankAccount).toHaveBeenCalled();
    });

    it('Method handleSubmitOtp SHOULD handle error WHEN OTP verify not success', () => {
        // given
        underTest.inputs.nativeElement.value = ['1', '2', '3', '4', '5', '6'];
        underTest.otpValue = ['1', '2', '3', '4', '5', '6'];
        underTest.isInCorrectOTP = false;
        underTest.isFailed = false;
        mockOtpGuard.enteredOtpValue = '123456';
        const mockError = {
            error: {
                errorMessage: 'errorMessage'
            }
        };
        spyOn(mockBankAccountService, 'verifyOtp').and.returnValue(Observable.throw(mockError));
        spyOn(underTest, 'updateStateOnError').and.stub();

        // when
        underTest.handleSubmitOtp();

        // then
        expect(mockBankAccountService.verifyOtp).toHaveBeenCalledWith(mockOtpGuard.enteredOtpValue);
        expect(underTest.updateStateOnError).toHaveBeenCalled();
        expect(underTest.isInCorrectOTP).toBeTruthy();
        expect(underTest.isFailed).toBeTruthy();
        expect(underTest.errorMessage).toEqual(mockError.error.errorMessage);
    });

    it('Method setOtpToken SHOULD set token to local storage WHEN called', () => {
        // given
        const otpToken = 'OTPToken';
        spyOn(mockLocalStorageService, 'setItem').withArgs('otpToken', otpToken).and.stub();

        // when
        underTest.setOtpToken(otpToken);

        // then
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('otpToken', otpToken);
    });

    it('Method updateStateOnSuccess SHOULD update state correctly WHEN called', () => {
        // given
        underTest.isFailed = true;
        underTest.isInCorrectOTP = false;
        mockOtpGuard.isValidOtp = true;
        spyOn(mockOtpGuard, 'canActivate').and.stub();

        // when
        underTest.updateStateOnSuccess();

        // then
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.isInCorrectOTP).toBeFalsy();
        expect(mockOtpGuard.isValidOtp).toBeTruthy();
        expect(mockOtpGuard.canActivate).toHaveBeenCalled();
    });

    it('Method updateStateOnError SHOULD update state correctly WHEN called', () => {
        // given
        mockOtpGuard.isValidOtp = false;
        underTest.isVerifingOtp = false;
        spyOn(mockOtpGuard, 'canActivate').and.stub();

        // when
        underTest.updateStateOnError();

        // then
        expect(underTest.isVerifingOtp).toBeFalsy();
        expect(mockOtpGuard.isValidOtp).toBeFalsy();
        expect(mockOtpGuard.canActivate).toHaveBeenCalled();
    });

    it('Method isOtpTokenExist SHOULD return correct value WHEN called', () => {
        // given
        underTest.otpToken = null;
        spyOn(mockLocalStorageService, 'getItem').and.stub();

        // when
        const actual = underTest.isOtpTokenExist();

        // then
        expect(actual).toEqual(!!underTest.otpToken);
    });

    it('Method getBankAccount SHOULD return bank account WHEN called success', () => {
        // given
        const bankAccount = {
            bankId: '123456'
        };
        underTest.isVerifingOtp = true;
        const url = '/dashboard/account-settings/bank-account/show';
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));
        spyOn(underTest, 'updateStateOnSuccess').and.stub();
        spyOn(mockBankAccountService, 'setBankAccount').withArgs(bankAccount).and.stub();

        // when
        underTest.getBankAccount();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith([url]);
        expect(underTest.updateStateOnSuccess).toHaveBeenCalled();
        expect(mockBankAccountService.setBankAccount).toHaveBeenCalledWith(bankAccount);
        expect(underTest.isVerifingOtp).toBeFalsy();
    });

    it('Method handleSendOtp SHOULD call method correctly WHEN called success', () => {
        // given
        underTest.isResentOTP = false;
        underTest.currentStep = otpVerificationStep[0];
        const response = true;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(Observable.of(response));

        // when
        underTest.handleSendOtp();

        // then
        expect(mockBankAccountService.requestOtp).toHaveBeenCalled();
        expect(underTest.isResentOTP).toBeTruthy();
        expect(underTest.currentStep).toEqual(otpVerificationStep[1]);
    });

    it('Method handleSendOtp SHOULD handle error WHEN called error', () => {
        // given
        underTest.isResentOTP = false;
        underTest.currentStep = otpVerificationStep[0];
        const response = false;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(Observable.throw('error'));

        // when
        underTest.handleSendOtp();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isFailed).toBeTruthy();
    });

    it('Method handleResendOtp SHOULD call method correctly WHEN called', () => {
        // given
        underTest.isResentOTP = false;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(Observable.of(true));

        // when
        underTest.handleResendOtp();

        // then
        expect(underTest.isResentOTP).toBeTruthy();
        expect(underTest.isFailed).toBeFalsy();
        expect(mockBankAccountService.requestOtp).toHaveBeenCalled();
    });
});

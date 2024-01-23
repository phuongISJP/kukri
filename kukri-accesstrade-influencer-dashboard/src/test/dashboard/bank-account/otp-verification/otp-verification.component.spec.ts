import {Observable, of, throwError} from 'rxjs';
import {
    OtpVerificationComponent
} from '../../../../app/dashboard/bank-account/otp-verification/otp-verification.component';
import {inject, TestBed} from '@angular/core/testing';
import {BankAccountService, LocalStorageService, PublisherAccountService} from '../../../../app';
import {Router} from '@angular/router';
import {OtpGuard} from '../../../../app/shared/guards/otp.guard';
import {ElementRef} from '@angular/core';
import 'rxjs-compat/add/observable/of';

class MockOtpGuard {
    isValidOtp: boolean;
    enteredOtpValue: string;

    canActivate() {
        return true;
    }
}

class MockPublisherAccountService {
    getAccount(): Observable<any> {
        return of(null);
    }
}

class MockBankAccountService {
    requestOtp(): Observable<any> {
        return of();
    }

    verifyOtp(otp: string): Observable<any> {
        return of();
    }

    getBankAccount(): Observable<any> {
        return of();
    }
}

class MockLocalStorageService {
    setItem(key: string, value: string) {
    }

    getStringItem(key: string) {

    }
}

describe('OtpVerificationComponent Test', () => {
    let underTest: OtpVerificationComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockOtpGuard = new MockOtpGuard();
    const mockRouter = {
        url: 'otp-verification?step=1',
        navigate: jasmine.createSpy('navigate')
    };
    const mockBankAccountService = new MockBankAccountService();
    const mockLocalStorageService = new MockLocalStorageService();


    beforeEach(() => {
        // @ts-ignore
        TestBed.configureTestingModule({
            providers: [
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter},
                {provide: OtpGuard, useValue: mockOtpGuard},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: LocalStorageService, useValue: mockLocalStorageService},
            ]
        });
    });

    beforeEach(inject([PublisherAccountService, Router, OtpGuard, BankAccountService, LocalStorageService],
        (
            publisherAccountService: PublisherAccountService,
            router: Router,
            otpGuard: OtpGuard,
            bankAccountService: BankAccountService,
            localStorageService: LocalStorageService
        ) => {
            underTest = new OtpVerificationComponent(
                publisherAccountService,
                router,
                otpGuard,
                bankAccountService,
                localStorageService);
            underTest.inputs = new ElementRef<any>(document.createElement('input'));
        }));

    it('Method ngOnInit SHOULD call method correctly WHEN initial component', () => {
        // given
        const publisherAccount = {
            email: 'test@gmail.com'
        };
        underTest.userEmail = '';
        mockRouter.url = 'otp-verification?step=1';
        underTest.currentStep = 1;
        spyOn(mockPublisherAccountService, 'getAccount').and.returnValue(of(publisherAccount));

        // when
        underTest.ngOnInit();

        // then
        expect(mockPublisherAccountService.getAccount).toHaveBeenCalled();
        expect(underTest.currentStep).toEqual(1);
    });

    it('Method handleSubmitOtp SHOULD call method correctly WHEN OTP verify success', () => {
        // given
        underTest.inputs.nativeElement.value = ['1', '2', '3', '4', '5', '6'];
        underTest.otpValue = ['1', '2', '3', '4', '5', '6'];
        const response = {otpToken: 'OTPToken'};
        mockOtpGuard.enteredOtpValue = '123456';
        spyOn(mockBankAccountService, 'verifyOtp').and.returnValue(of(response));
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
        spyOn(mockBankAccountService, 'verifyOtp').and.returnValue(throwError(mockError));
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

    it('Method getBankAccount SHOULD return bank account WHEN called success', () => {
        // given
        const response = {
            bankAccount: {
                bankName: 'bankName',
                bankBranch: 'bankBranch',
                bankAccountNumber: 'bankAccountNumber',
                bankAccountName: 'bankAccountName',
                bankAccountType: 'bankAccountType'
            }
        };
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(of(response));
        spyOn(underTest, 'updateStateOnSuccess').and.stub();

        // when
        underTest.getBankAccount();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(underTest.updateStateOnSuccess).toHaveBeenCalled();
        expect(underTest.isVerifingOtp).toBeFalsy();
    });

    it('Method getBankAccount SHOULD handle error WHEN called error', () => {
        // given
        const url = 'dashboard/account/bank-account/otp-verification';
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(throwError('error'));
        spyOn(underTest, 'updateStateOnError').and.stub();

        // when
        underTest.getBankAccount();

        // then
        expect(mockBankAccountService.getBankAccount).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith([url], {queryParams: {step: 1}, queryParamsHandling: 'merge'});
        expect(underTest.updateStateOnError).toHaveBeenCalled();
        expect(underTest.isVerifingOtp).toBeFalsy();
    });

    it('Method handleSendOtp SHOULD call method correctly WHEN called success', () => {
        // given
        underTest.isResentOTP = false;
        underTest.currentStep = 1;
        const response = true;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(of(response));

        // when
        underTest.handleSendOtp();

        // then
        expect(mockBankAccountService.requestOtp).toHaveBeenCalled();
        expect(underTest.isResentOTP).toBeTruthy();
        expect(underTest.currentStep).toEqual(2);
    });

    it('Method handleSendOtp SHOULD handle error WHEN called error', () => {
        // given
        underTest.isResentOTP = false;
        underTest.currentStep = 1;
        const response = false;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(throwError('error'));

        // when
        underTest.handleSendOtp();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isFailed).toBeTruthy();
    });

    it('Method handleResendOtp SHOULD call method correctly WHEN called', () => {
        // given
        underTest.isResentOTP = false;
        spyOn(mockBankAccountService, 'requestOtp').and.returnValue(of(true));

        // when
        underTest.handleResendOtp();

        // then
        expect(underTest.isResentOTP).toBeTruthy();
        expect(underTest.isFailed).toBeFalsy();
        expect(mockBankAccountService.requestOtp).toHaveBeenCalled();
    });
});

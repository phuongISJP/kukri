import {inject, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {AccountTabPath, PublisherAccountService} from '../../../../../app';
import {BehaviorSubject, Observable} from 'rxjs';
import {
    OtpVerificationComponent
} from "../../../../../app/dashboard/account-settings/bank-account/otp-verification/otp-verification.component";
import {OtpGuard} from "../../../../../app/shared/guards/otp.guard";
import {otpVerificationStep} from "../../../../../app/shared/constants/account-setting/bank-accout";

class MockOtpGuard {
    canActivate() {
        return true;
    }

    validateOTP(otp: any): boolean {
        return true;
    }

    enteredOtpValue: '123456';
}

class MockPublisherAccountService {
    publisherAccount: BehaviorSubject<any> = new BehaviorSubject<any>(null);
    publisherAccount$ = this.publisherAccount.asObservable();
}

describe('OtpVerificationComponent Test', () => {
    let underTest: OtpVerificationComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockOtpGuard = new MockOtpGuard();
    const mockRouter = {
        url: 'otp-verification?step=1', // Đặt URL mock tùy theo trường hợp kiểm tra của bạn
        navigate: jasmine.createSpy('navigate')
    };


    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter},
                {provide: OtpGuard, useValue: mockOtpGuard},
            ]
        });
    });

    beforeEach(inject([PublisherAccountService, Router, OtpGuard],
        (publisherAccountService: PublisherAccountService, router: Router, otpGuard: OtpGuard) => {
            underTest = new OtpVerificationComponent(publisherAccountService, router, otpGuard);
        }));

    it('Method ngOnInit SHOULD call method correctly WHEN initial component', () => {
        // given
        const publisherAccount = {
            email: 'test@gmail.com'
        };
        underTest.userEmail = '';
        mockRouter.url = 'otp-verification?step=1';
        underTest.currentStep = otpVerificationStep[0];
        spyOn(underTest, 'setCountdownTimer').and.stub();
        const spyOnPublisherAccount = mockPublisherAccountService.publisherAccount$ = new Observable<any>(observer => {
            observer.next(publisherAccount);
        });

        // when
        underTest.ngOnInit();

        // then
        expect(spyOnPublisherAccount).toEqual(mockPublisherAccountService.publisherAccount$);
        expect(underTest.currentStep).toEqual(otpVerificationStep[0]);
        expect(underTest.setCountdownTimer).toHaveBeenCalled();
    });
});
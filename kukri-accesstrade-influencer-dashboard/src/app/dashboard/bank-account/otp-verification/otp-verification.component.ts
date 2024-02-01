import {Component, ElementRef, HostListener, OnInit, ViewChild} from '@angular/core';
import {NgForm} from '@angular/forms';
import {Router} from '@angular/router';
import {tap} from 'rxjs/operators';
import {
    bankAccountDetailsPath,
    bankAccountEditPath,
    expiredOTPMessage,
    otpMessage,
    otpSendSuccessMessage, otpVerificationPath,
    otpVerificationStep
} from 'src/app/shared/constants/bank-account';
import {OtpGuard} from '../../../shared/guards/otp.guard';
import {BankAccountService, localStorageName, LocalStorageService, PublisherAccountService} from 'src/app/shared';
import {BACKSPACE, DELETE, END, HOME} from '../../../shared/constants/keycodes';


@Component({
    selector: 'app-otp-verification',
    templateUrl: './otp-verification.component.html',
    styleUrls: ['./otp-verification.component.scss']
})
export class OtpVerificationComponent implements OnInit {
    @ViewChild('inputs', {static: false}) inputs: ElementRef;
    @ViewChild('otpForm', {static: false}) otpForm: NgForm;
    protected readonly otpVerificationStep = otpVerificationStep;
    protected readonly otpMessage = otpMessage;
    protected readonly expiredOTPMessage = expiredOTPMessage;
    protected readonly otpSendSuccessMessage = otpSendSuccessMessage;
    protected readonly STEP1 = 0;
    protected readonly STEP2 = 1;
    protected readonly OTP_LIMIT_TIME = 5;
    protected readonly OTP_RESEND_LIMIT_TIME = 0.5;
    protected readonly TARGET_EDIT = 'target=edit';
    protected readonly MERGE = 'merge';
    errorMessage = '';
    userEmail = '';
    otpToken: string;
    isShowCountDown: boolean;
    otpValue: any = [];
    isInCorrectOTP = false;
    isExpiredOTP = false;
    currentStep = otpVerificationStep[this.STEP1];
    isVerifingOtp = false;

    constructor(
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        private otpGuard: OtpGuard,
        private bankAccountService: BankAccountService,
        private localStorageService: LocalStorageService
    ) {

    }

    account: any = {};
    isFailed = false;
    minute = '';
    countDownDate = 0;
    countDownResendOtp = 0;
    isResentOTPMessage = false;
    isResentOTP: boolean;
    isLoading: boolean;
    isVerifyingOtp: boolean;

    ngOnInit(): void {
        this.isVerifyingOtp = true;
        this.publisherAccountService.getAccount().subscribe((account: any) => {
            this.userEmail = account.email;
        });
        this.getBankAccount();
        if (this.router.url.includes('step=2')) {
            this.currentStep = otpVerificationStep[this.STEP2];
        } else {
            this.currentStep = otpVerificationStep[this.STEP1];
        }
        this.setCountdownTimer(this.OTP_LIMIT_TIME);
        this.setCountdownResendOtp();
    }

    @HostListener('window:keyup', ['$event'])
    keyEvent(event: KeyboardEvent) {
        if (this.currentStep === otpVerificationStep[this.STEP2]) {
            const key = event.key.toLowerCase();
            let firstInput: { focus: () => void; };
            let lastInput: { focus: () => void; };
            if (this.inputs && this.inputs.nativeElement) {
                firstInput = this.inputs.nativeElement.querySelector('input');
                lastInput = this.inputs.nativeElement.querySelector('input:last-child');
            }
            switch (key) {
                case BACKSPACE:
                case DELETE:
                    this.clearOtp();
                    firstInput.focus();
                    break;
                case HOME:
                    if (firstInput) {
                        firstInput.focus();
                    }
                    break;
                case END:
                    if (lastInput) {
                        lastInput.focus();
                    }
                    break;
            }
        }
    }

    @HostListener('window:input', ['$event'])
    onInput(event: any) {
        const target = event.target as HTMLInputElement;
        const value = target.value;
        if (isNaN(Number(value))) {
            target.value = '';
            return;
        }
        if (value !== '') {
            const next = target.nextElementSibling as HTMLInputElement;
            if (next) {
                next.focus();
            }
        }
    }

    @HostListener('paste', ['$event'])
    onPaste(event: ClipboardEvent) {
        if (this.currentStep === otpVerificationStep[this.STEP2]) {
            const clipboardData = event.clipboardData || (window as any).clipboardData;
            if (clipboardData) {
                let pastedText = clipboardData.getData('text');
                pastedText = pastedText.replace(/\s/g, '');
                const inputs = this.inputs.nativeElement.querySelectorAll('input');
                const pastedTextArray = pastedText.split('');
                pastedTextArray.forEach((char: any, index: number) => {
                    if (inputs[index] && !isNaN(Number(char))) {
                        inputs[index].value = char;
                        this.otpValue[index] = Number(char);
                    }
                });
                this.setOtpValue();
                event.preventDefault();
            }
        }
    }

    focusFistInput() {
        const inputs = this.inputs.nativeElement.querySelectorAll('input');
        if (inputs.length > 0) {
            inputs[0].focus();
        }
    }

    handleResendOtp() {
        this.isResentOTP = !this.isResentOTP;
        this.setLimitTime(this.OTP_LIMIT_TIME);
        this.setCountdownTimer(this.OTP_LIMIT_TIME);
        this.clearOtp();
        this.setLimitTimeForResendOtp(this.OTP_RESEND_LIMIT_TIME);
        this.setCountdownResendOtp();
        this.bankAccountService.requestOtp().subscribe(() => {
                this.isFailed = false;
            },
            error => {
                this.isFailed = true;
            });
    }

    handleSendOtp() {
        this.isLoading = true;
        this.bankAccountService.requestOtp().subscribe({
            next: (response: any) => {
                if (response) {
                    this.isResentOTP = true;
                    this.currentStep = otpVerificationStep[this.STEP2];
                    this.setLimitTime();
                    this.setCountdownTimer(this.OTP_LIMIT_TIME);
                    this.router.navigate([otpVerificationPath], {
                        queryParams: {step: otpVerificationStep[this.STEP2]},
                        queryParamsHandling: this.MERGE
                    });
                    this.isLoading = false;
                    this.isFailed = false;
                }
            },
            error: error => {
                this.isLoading = false;
                this.isFailed = true;
            },
        });
    }

    handleSubmitOtp() {
        this.setOtpValue();
        this.otpGuard.enteredOtpValue = this.otpValue.join('');
        this.bankAccountService.verifyOtp(this.otpGuard.enteredOtpValue)
            .pipe(
                tap((res: any) => {
                    this.setOtpToken(res.otpToken);
                    this.updateStateOnSuccess();
                })
            )
            .subscribe({
                next: () => {
                    this.getBankAccount();
                    this.handleNavigate();
                },
                error: error => {
                    this.isInCorrectOTP = !this.isInCorrectOTP;
                    this.inputs.nativeElement.classList.add('incorrect');
                    setTimeout(() => {
                        this.inputs.nativeElement.classList.remove('incorrect');
                        this.errorMessage = undefined;
                    }, 3000);
                    this.isFailed = true;
                    this.errorMessage = error.error.errorMessage;
                    this.updateStateOnError();
                }
            });
    }

    getBankAccount() {
        this.bankAccountService.getBankAccount().subscribe({
            next: (response: any) => {
                this.updateStateOnSuccess();
                this.handleNavigate();
                this.isVerifyingOtp = false;
            },
            error: (error) => {
                this.isFailed = true;
                this.isVerifyingOtp = false;
                this.router.navigate([otpVerificationPath], {
                    queryParams: {step: otpVerificationStep[this.STEP1]},
                    queryParamsHandling: this.MERGE
                });
                this.updateStateOnError();
            }
        });
    }

    setOtpToken(token: any) {
        this.localStorageService.setItem(localStorageName.otpToken, token);
    }

    updateStateOnSuccess() {
        this.otpGuard.isValidOtp = true;
        this.isFailed = false;
        this.otpGuard.canActivate();
    }

    updateStateOnError() {
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.isVerifyingOtp = false;
    }

    goBack() {
        this.router.navigate(['dashboard/account']);
    }

    private handleNavigate() {
        this.router.url.includes(this.TARGET_EDIT) ? this.navigateToEdit() : this.navigateToBankAccount();
    }

    private setCountdownTimer(minute: number) {
        this.isShowCountDown = true;
        this.countDownDate = Number(localStorage.getItem(localStorageName.countDownDate));
        if (!this.countDownDate) {
            this.setLimitTime(minute);
        }
        const countDown = setInterval(() => {
            const now = new Date().getTime();
            const distance = this.countDownDate - now;
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            let seconds: any = Math.floor((distance % (1000 * 60)) / 1000);
            seconds = seconds < 10 ? '0' + seconds : seconds;
            this.minute = minutes + ':' + seconds;
            if (distance < 0) {
                clearInterval(countDown);
                localStorage.removeItem(localStorageName.countDownDate);
                this.isShowCountDown = false;
                this.isExpiredOTP = !this.isExpiredOTP;
            }
        });
    }

    private setCountdownResendOtp() {
        this.isResentOTPMessage = true;
        this.countDownResendOtp = Number(localStorage.getItem(localStorageName.resendOtpCountDown));
        if (!this.countDownResendOtp) {
            this.isResentOTPMessage = false;
            this.setLimitTimeForResendOtp(this.OTP_RESEND_LIMIT_TIME);
        }
        const countDown = setInterval(() => {
            const now = new Date().getTime();
            const distance = this.countDownResendOtp - now;
            if (distance < 0) {
                clearInterval(countDown);
                localStorage.removeItem(localStorageName.resendOtpCountDown);
                this.isResentOTPMessage = false;
            }
        });
    }

    private navigateToBankAccount() {
        this.router.navigate([bankAccountDetailsPath]);
    }

    private navigateToEdit() {
        this.router.navigate([bankAccountEditPath]);
    }

    private setOtpValue() {
        const inputs = this.inputs.nativeElement.querySelectorAll('input');
        this.otpValue = [];
        let isValid: boolean;
        isValid = Array.from(inputs).every((input: any) => {
            return input.value && !isNaN(Number(input.value));
        });
        if (isValid) {
            inputs.forEach((input: any) => {
                this.otpValue.push(input.value);
            });
        }
        console.log(this.otpValue);
    }

    private setLimitTime(minute: number = 5) {
        this.countDownDate = new Date().getTime() + minute * 60 * 1000;
        localStorage.setItem(localStorageName.countDownDate, this.countDownDate.toString());
        this.isShowCountDown = true;
    }

    private setLimitTimeForResendOtp(minute: number = 0.5) {
        const initTime = new Date().getTime() + minute * 60 * 1000;
        localStorage.setItem(localStorageName.resendOtpCountDown, initTime.toString());
    }
    private clearOtp() {
        const inputs = this.inputs.nativeElement.querySelectorAll('input');
        if (!inputs) { return; }
        inputs.forEach((input: any) => {
            input.value = '';
        });
    }
}

import {
    Component,
    ElementRef,
    HostListener,
    OnDestroy,
    OnInit,
    ViewChild
} from '@angular/core';
import { NgForm } from '@angular/forms';
import {
    AccountTabPath,
    BACKSPACE,
    BankAccountService,
    DELETE,
    END,
    expiredOTPMessage,
    HOME,
    localStorageName,
    LocalStorageService,
    otpMessage,
    otpSendSuccessMessage,
    otpVerificationStep
} from '../../../../shared';
import { Router } from '@angular/router';
import { OtpGuard } from '../../../../shared/guards/otp.guard';
import { tap } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../store/app.state';
import { selectAccountDetails } from '../../../../store/selectors/account.selectors';
import { Subscription } from 'rxjs/Subscription';


@Component({
    selector: 'otp-verification',
    templateUrl: './otp-verification.component.html',
    styleUrls: ['./otp-verification.component.scss']
})
export class OtpVerificationComponent implements OnInit, OnDestroy {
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
    publisherAccount: any = {};
    currentStep = otpVerificationStep[this.STEP1];
    isMobile = false;

    constructor(
        private router: Router,
        private otpGuard: OtpGuard,
        private bankAccountService: BankAccountService,
        private localStorageService: LocalStorageService,
        private store: Store<AppState>,
    ) {
        this.detectMobile();
    }

    account: any = {};
    isFailed: boolean = false;
    minute: string = '';
    countDownDate: number = 0;
    countDownResendOtp: number = 0;
    isResentOTPMessage: boolean = false;
    isResentOTP: boolean;
    isLoading: boolean;
    isVerifyingOtp: boolean;
    subscriptions: Subscription[] = [];

    ngOnInit(): void {
        this.isVerifyingOtp = true;
        if (this.isOtpTokenExist()) {
            this.getBankAccount();
        } else {
            this.updateStateOnError();
        }
        this.subscriptions.push(this.store.select(selectAccountDetails).subscribe((account) => {
            if (account && account.accountDetails) {
                this.publisherAccount = account.accountDetails;
                this.userEmail = this.publisherAccount.email || this.publisherAccount.contactEmail;
            }
        }));
        if (this.router.url.includes('step=2')) {
            this.currentStep = otpVerificationStep[this.STEP2];
        } else {
            this.currentStep = otpVerificationStep[this.STEP1];
        }
        this.setCountdownTimer(this.OTP_LIMIT_TIME);
        this.setCountdownResendOtp();
    }

    ngOnDestroy() {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
    }

    @HostListener('window:keyup', ['$event'])
    keyEvent(event: KeyboardEvent) {
        if (this.currentStep == otpVerificationStep[this.STEP2]) {
            const key = event.key.toLowerCase();
            let firstInput: { focus: () => void; }, lastInput: { focus: () => void; }, currentInput: { value: string; };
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
        let target = event.target as HTMLInputElement;
        const value = target.value;
        if (isNaN(Number(value))) {
            target.value = '';
            return;
        }
        if (value != "") {
            let next = target.nextElementSibling as HTMLInputElement;
            if (next) {
                next.focus();
            }
        }
    }

    @HostListener('paste', ['$event'])
    onPaste(event: ClipboardEvent) {
        if (this.currentStep == otpVerificationStep[this.STEP2]) {
            let clipboardData = event.clipboardData || (window as any).clipboardData;
            if (clipboardData) {
                let pastedText = clipboardData.getData('text');
                pastedText = pastedText.replace(/\s/g, '');
                let inputs = this.inputs.nativeElement.querySelectorAll('input');
                let pastedTextArray = pastedText.split('');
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
    @HostListener('window:resize', ['$event'])
    onResize() {
        this.detectMobile();
    }

    focusFistInput() {
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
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
        this.bankAccountService.requestOtp().subscribe((response: any) => {
            if (response) {
                this.isResentOTP = true;
                this.currentStep = otpVerificationStep[this.STEP2];
                this.setLimitTime();
                this.setCountdownTimer(this.OTP_LIMIT_TIME);
                this.router.navigate([AccountTabPath.otpVerification], {
                    queryParams: {step: otpVerificationStep[this.STEP2]},
                    queryParamsHandling: this.MERGE
                });
                this.isLoading = false;
                this.isFailed = false;
            }
        }, error => {
            this.isLoading = false;
            this.isFailed = true;
        });
    }

    handleSubmitOtp() {
        this.isLoading = true;
        this.setOtpValue();
        this.otpGuard.enteredOtpValue = this.otpValue.join('');
        this.bankAccountService.verifyOtp(this.otpGuard.enteredOtpValue)
            .pipe(
                tap(response => {
                    this.setOtpToken(response.otpToken);
                    this.updateStateOnSuccess();
                })
            )
            .subscribe({
                next: () => {
                    this.getBankAccount();
                    this.handleNavigate();
                    this.isLoading = false;
                },
                error: error => {
                    this.isInCorrectOTP = !this.isInCorrectOTP;
                    this.isFailed = true;
                    this.errorMessage = error.error.errorMessage;
                    this.updateStateOnError();
                    this.isLoading = false;
                }
            });
    }

    getBankAccount() {
        this.bankAccountService.getBankAccount().subscribe({
            next: (response: any) => {
                this.updateStateOnSuccess();
                this.bankAccountService.setBankAccount(response);
                this.handleNavigate();
                this.isVerifyingOtp = false;
            },
            error: (error) => {
                this.isFailed = true;
                this.isVerifyingOtp = false;
                this.router.navigate([AccountTabPath.otpVerification], {
                    queryParams: {step: otpVerificationStep[this.STEP1]},
                    queryParamsHandling: this.MERGE
                });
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

    private handleNavigate() {
        this.router.url.includes(this.TARGET_EDIT) ? this.navigateToEdit() : this.navigateToBankAccount();
    }

    private setCountdownTimer(minute: number) {
        this.isShowCountDown = true;
        this.countDownDate = Number(localStorage.getItem(localStorageName.countDownDate));
        if (!this.countDownDate) {
            this.setLimitTime(minute);
        }
        let countDown = setInterval(() => {
            let now = new Date().getTime();
            let distance = this.countDownDate - now;
            let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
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
        let countDown = setInterval(() => {
            let now = new Date().getTime();
            let distance = this.countDownResendOtp - now;
            if (distance < 0) {
                clearInterval(countDown);
                localStorage.removeItem(localStorageName.resendOtpCountDown);
                this.isResentOTPMessage = false;
            }
        });
    }

    private navigateToBankAccount() {
        this.router.navigate([AccountTabPath.bankAccount]);
    }

    private navigateToEdit() {
        this.router.navigate([AccountTabPath.bankAccountEdit]);
    }

    private setOtpValue() {
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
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
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
        if (!inputs) return;
        inputs.forEach((input: any) => {
            input.value = '';
        });
    }

    private detectMobile() {
        this.isMobile = window.innerWidth < 768;
    }

    isOtpTokenExist() {
        this.otpToken = localStorage.getItem(localStorageName.otpToken);
        return !!this.otpToken;
    }
}

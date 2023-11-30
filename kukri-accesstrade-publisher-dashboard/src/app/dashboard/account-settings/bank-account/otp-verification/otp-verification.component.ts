import {Component, ElementRef, HostListener, OnInit, ViewChild} from '@angular/core';
import {NgForm} from '@angular/forms';
import {
    AccountTabPath,
    BACKSPACE,
    BankAccountService,
    DELETE,
    END,
    expiredOTPMessage,
    HOME,
    inCorrectOTPMessage,
    localStorageName,
    LocalStorageService,
    otpMessage,
    otpSendSuccessMessage,
    otpVerificationStep,
    PublisherAccountService
} from '../../../../shared';
import {Router} from '@angular/router';
import {OtpGuard} from '../../../../shared/guards/otp.guard';
import {switchMap, switchMapTo, tap} from 'rxjs/operators';


@Component({
    selector: 'otp-verification',
    templateUrl: './otp-verification.component.html',
    styleUrls: ['./otp-verification.component.scss']
})
export class OtpVerificationComponent implements OnInit {
    @ViewChild('inputs', {static: false}) inputs: ElementRef;
    @ViewChild('otpForm', {static: false}) otpForm: NgForm;
    userEmail: string = '';
    otpToken: string;
    isShowCountDown: boolean;
    currentStep = otpVerificationStep[0];
    otpValue: any = [];
    isInCorrectOTP: boolean = false;
    publicherAccount: any = {};
    protected readonly otpVerificationStep = otpVerificationStep;
    protected readonly otpMessage = otpMessage;
    protected readonly inCorrectOTPMessage = inCorrectOTPMessage;
    protected readonly expiredOTPMessage = expiredOTPMessage;
    protected readonly otpSendSuccessMessage = otpSendSuccessMessage;

    constructor(
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        private otpGuard: OtpGuard,
        private bankAccountService: BankAccountService,
        private localStorageService: LocalStorageService
    ) {
    }

    account: any = {};
    isFailed: boolean = false;
    minute: string = '';
    countDownDate: number = 0;
    isResentOTP: boolean;
    isLoading: boolean;


    ngOnInit(): void {
        if (this.isOtpTokenExist()) {
            this.getBankAccount();
        } else {
            this.updateStateOnError();
        }
        this.publisherAccountService.publisherAccount$.subscribe((publisherAccount: any) => {
            if (publisherAccount) {
                this.publicherAccount = publisherAccount;
                this.userEmail = publisherAccount.email || publisherAccount.contactEmail;
            }
        });
        if (this.router.url.includes('step=2')) {
            this.currentStep = otpVerificationStep[1];
        } else {
            this.currentStep = otpVerificationStep[0];
        }
        this.setCountdownTimer();
    }

    @HostListener('window:keyup', ['$event'])
    keyEvent(event: KeyboardEvent) {
        if (this.currentStep == otpVerificationStep[1]) {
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
        if (this.currentStep == otpVerificationStep[1]) {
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

    focusFistInput() {
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
        if (inputs.length > 0) {
            inputs[0].focus();
        }
    }

    setCountdownTimer() {
        this.isShowCountDown = true;
        this.countDownDate = Number(localStorage.getItem(localStorageName.countDownDate));
        if (!this.countDownDate) {
            this.setLimitTime();
        }

        let x = setInterval(() => {
            let now = new Date().getTime();
            let distance = this.countDownDate - now;
            let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            let seconds: any = Math.floor((distance % (1000 * 60)) / 1000);
            seconds = seconds < 10 ? '0' + seconds : seconds;
            this.minute = minutes + ':' + seconds;
            if (distance < 0) {
                clearInterval(x);
                localStorage.removeItem(localStorageName.countDownDate);
                this.isShowCountDown = false;
            }
        });
    }

    handleResendOtp() {
        this.isResentOTP = !this.isResentOTP;
        this.setLimitTime();
        this.setCountdownTimer();
        this.clearOtp();
        this.bankAccountService.requestOtp().subscribe((response: any) => {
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
                this.currentStep = otpVerificationStep[1];
                this.setLimitTime();
                this.setCountdownTimer();
                this.router.navigate([AccountTabPath.otpVerification], {
                    queryParams: {step: otpVerificationStep[1]},
                    queryParamsHandling: 'merge'
                });
                this.isLoading = false;
                this.isFailed = false;
            } else {
                this.isLoading = false;
                this.isFailed = true;
            }
        });
    }

    handleSubmitOtp() {
        this.setOtpValue();
        this.otpGuard.enteredOtpValue = this.otpValue.join('');
        this.bankAccountService.verifyOtp(this.otpGuard.enteredOtpValue)
            .pipe(
                tap(response => {
                    this.storeOtpToken(response.otpToken);
                    this.updateStateOnSuccess();
                }),
                tap(response => {
                    this.router.url.includes('edit') ? this.navigateToEdit() : this.navigateToBankAccount();
                })
            )
            .subscribe({
                error: error => {
                    this.updateStateOnError();
                }
            });
    }

    storeOtpToken(token: any) {
        this.localStorageService.setItem(localStorageName.otpToken, token);
        this.isFailed = false;
    }

    updateStateOnSuccess() {
        this.otpGuard.isValidOtp = true;
        this.otpGuard.canActivate();
    }

    navigateToBankAccount() {
        this.router.navigate([AccountTabPath.bankAccount]);
    }

    navigateToEdit() {
        this.router.navigate([AccountTabPath.bankAccountEdit]);
    }

    updateStateOnError() {
        this.isInCorrectOTP = true;
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.isFailed = true;
    }


    setOtpValue() {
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

    setLimitTime() {
        this.countDownDate = new Date().getTime() + 5 * 60 * 1000;
        localStorage.setItem(localStorageName.countDownDate, this.countDownDate.toString());
    }

    clearOtp() {
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
        if (!inputs) return;
        inputs.forEach((input: any) => {
            input.value = '';
        });
    }

    isOtpTokenExist() {
        this.otpToken = localStorage.getItem(localStorageName.otpToken);
        return !!this.otpToken;
    }

    getBankAccount() {
        this.bankAccountService.getBankAccount().subscribe({
            next: (response: any) => {
                this.updateStateOnSuccess()
                this.bankAccountService.setBankAccount(response);
                this.router.url.includes('edit') ? this.navigateToEdit() : this.navigateToBankAccount();
            },
            error: (error) => {
                this.isFailed = true;
                this.router.navigate([AccountTabPath.otpVerification], {
                    queryParams: {step: otpVerificationStep[0]},
                    queryParamsHandling: 'merge'
                });
            }
        });
    }
}

import {Component, ElementRef, HostListener, OnInit, ViewChild} from "@angular/core";
import {
    AccountTabPath,
    ARROW_LEFT,
    ARROW_RIGHT,
    BACKSPACE,
    DELETE,
    END,
    HOME,
    localStorageName,
    PublisherAccountService
} from "../../../../shared";
import {NgForm} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {OtpGuard} from "../../../../shared/guards/otp.guard";
import {
    inCorrectOTPMessage,
    otpMessage, otpSendSuccessMessage,
    otpVerificationStep
} from "../../../../shared/constants/account-setting/bank-accout";


@Component({
    selector: 'otp-verification',
    templateUrl: './otp-verification.component.html',
    styleUrls: ['./otp-verification.component.scss'],
})
export class OtpVerificationComponent implements OnInit {
    @ViewChild('inputs', {static: false}) inputs: ElementRef;
    @ViewChild('otpForm', {static: false}) otpForm: NgForm;
    userEmail: string = '';
    isShowCountDown: boolean;
    currentStep = otpVerificationStep[0];
    otpValue: any = [];
    isInCorrectOTP: boolean = false;
    protected readonly otpVerificationStep = otpVerificationStep;
    protected readonly otpMessage = otpMessage;
    protected readonly inCorrectOTPMessage = inCorrectOTPMessage;
    protected readonly otpSendSuccessMessage = otpSendSuccessMessage;

    constructor(
        private publisherAccountService: PublisherAccountService,
        private router: Router,
        private otpGuard: OtpGuard,
    ) {
    }

    account: any = {};
    isFailed: boolean = false;
    minute: string = '';
    countDownDate: number = 0;
    isResentOTP: boolean;


    ngOnInit(): void {
        this.publisherAccountService.publisherAccount$.subscribe((publisherAccount: any) => {
            if (publisherAccount) {
                this.userEmail = publisherAccount.email;
            }
        });
        if(this.router.url.includes('step=2')) {
            this.currentStep = otpVerificationStep[1];
        } else {
            this.currentStep = otpVerificationStep[0];
        }
        this.setCountdownTimer();
    }

    @HostListener('window:keyup', ['$event'])
    keyEvent(event: KeyboardEvent) {
        if (this.currentStep == otpVerificationStep[1]) {
            const target = event.target as HTMLElement;
            const key = event.key.toLowerCase();
            let previous: HTMLInputElement , next: HTMLInputElement;
            let firstInput: { focus: () => void; }, lastInput: { focus: () => void; }, currentInput: { value: string; };
            if(target) {
                previous = target.previousElementSibling as HTMLInputElement;
                next = target.nextElementSibling as HTMLInputElement;
            }
            if (this.inputs && this.inputs.nativeElement) {
                firstInput = this.inputs.nativeElement.querySelector('input');
                lastInput = this.inputs.nativeElement.querySelector('input:last-child');
                currentInput = this.inputs.nativeElement.querySelector('input:focus');
            }
            switch (key) {
                case BACKSPACE:
                case DELETE:
                    target.innerHTML = '';
                    if (previous) {
                        previous.focus();
                    }
                    break;

                case ARROW_LEFT:
                    if (previous) {
                        previous.focus();
                    }
                    break;

                case ARROW_RIGHT:
                    if (next) {
                        next.focus();
                    }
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
            let numberKeyRegex = new RegExp('^[0-9]+$');
            if (numberKeyRegex.test(key)) {
                if (currentInput && currentInput.value != '') {
                    currentInput.value = key;
                    if (next) {
                        next.focus();
                    }
                }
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
                    if (isNaN(Number(char))) {
                        return;
                    }
                    if (index < inputs.length) {
                        inputs[index].value = char;
                    }
                    if (index == inputs.length - 1) {
                        inputs[index].focus();
                    }
                });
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
            this.countDownDate = new Date().getTime() + 5 * 60 * 1000;
            localStorage.setItem(localStorageName.countDownDate, this.countDownDate.toString());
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
                this.isFailed = true;
                this.isShowCountDown = false;
            }
        });
    }

    handleResendOtp() {
        this.isResentOTP = !this.isResentOTP;
        this.countDownDate = new Date().getTime() + 5 * 60 * 1000;
        localStorage.setItem(localStorageName.countDownDate, this.countDownDate.toString());
        this.setCountdownTimer();
    }

    handleSendOtp() {
        this.currentStep = otpVerificationStep[1];
        this.countDownDate = new Date().getTime() + 5 * 60 * 1000;
        localStorage.setItem(localStorageName.countDownDate, this.countDownDate.toString());
        this.setCountdownTimer();
        this.router.navigate([AccountTabPath.otpVerification], {
            queryParams: {step: 2},
            queryParamsHandling: 'merge'
        });
    }

    handleSubmitOtp() {
        let inputs = this.inputs.nativeElement.querySelectorAll('input');
        this.otpValue = [];
        inputs.forEach((input: any) => {
            this.otpValue.push(input.value);
        });
        this.otpGuard.enteredOtpValue = this.otpValue.join('');
        if (this.otpGuard.canActivate()) {
            const queryParams = this.router.parseUrl(this.router.url).queryParams;
            if (queryParams && queryParams.target == 'edit') {
                this.router.navigate([AccountTabPath.bankAccountEdit]);
            } else {
                this.router.navigate([AccountTabPath.bankAccount]);
            }
        } else {
            this.isFailed = true;
            this.isInCorrectOTP = !this.isInCorrectOTP;
        }
    }
}
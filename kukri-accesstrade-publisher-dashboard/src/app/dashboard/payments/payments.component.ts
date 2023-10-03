import {Component} from '@angular/core';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {
    AuthService,
    BankAccount,
    BankAccountService, countryCodes,
    countryNames,
    CountryService,
    datePipeDateFormat,
    DateRangePickerService,
    Email, Item,
    ItemGroup,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    MinimumPaymentDetails,
    MomentService,
    monthlyReportDefaultFromMonthsBefore,
    Payment,
    PaymentProcessStageDetailTitles,
    PaymentProcessSummary,
    PaymentsService,
    PaymentStatus,
    PaymentSummary,
    PopupConfiguration,
    PublisherAccountService,
    ResponseStatusCodes,
    supportPage,
    yearMonthPipeFormat,
} from '../../shared';
import {MatDialog} from '@angular/material';
import {InvoiceDetailsComponent} from './invoice-details/invoice-details.component';
import {
    ProcessStageComponent as ProcessStageDetailsComponent
} from './process-stage-details/process-stage-details.component';
import {TranslateService} from "@ngx-translate/core";
import {PaymentProcessType} from 'src/app/shared/models/payments/payment-process.model';

const localizationStringEmailVerificationMessage: string = "emailVerificationMessage";
const localizationEmailVerificationSupportPageParameterName: string = "supportPage";

@Component({
    templateUrl: 'payments.component.html',
    styleUrls: ['payments.component.scss']
})

export class PaymentsComponent {

    payments: Payment[];
    datePipeDateFormat: string = datePipeDateFormat;
    yearMonthPipeFormat: string = yearMonthPipeFormat;
    alertDownloadFailed: boolean = true;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    publisherCurrency: string;
    paymentMinimumAmount: number;
    availablePayment: number = 0;
    paymentSummary: PaymentSummary;
    paymentProcessSummary: PaymentProcessSummary;

    isLoading: boolean;
    isFailed: boolean;
    fromMonth: string = "";
    toMonth: string = "";
    invoiceNumber: string = "";
    currentPageSize: number =  10;
    currentPage: number = 1;
    theTranslatedMonthBeforeLastMonth: string = '';
    theMonthBeforeLastMonth: string = '';
    isChecked: boolean = false;
    twoMonthsAgo: number = 2;
    isPendingForMerchantPayment: boolean = false;

    shouldShowUpdateBankAccountAlert : boolean = false;
    paymentProcessType = PaymentProcessType;

    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup: boolean = false;
    email: Email = new Email();
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    selectedCountry: Item = new Item();
    countries: ItemGroup[] = [
        new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
        new ItemGroup(countryNames.singapore, countryCodes.singapore),
        new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    ];

    constructor(
        private paymentsService: PaymentsService,
        private momentService: MomentService,
        private dateRangePickerService: DateRangePickerService,
        private countryService: CountryService,
        private bankAccountService: BankAccountService,
        private dialog: MatDialog,
        private translateService: TranslateService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private authService: AuthService,
        ) {
    }

    ngOnInit() {
        this.getMinimumPaymentDetails();
        this.initMonthRangePicker();
        this.checkBankAccount();
        this.theMonthBeforeLastMonth = this.momentService.getMonthOfPreviousMonth( this.twoMonthsAgo, 'MMMM' ).toUpperCase();
        this.setMonthBeforeLastMonth();
        this.updateTheMonthBeforeLastMonthOnLanguageChange();
        this.isAccountActivated();
        this.setEmail();
        this.getCountryCode();
    }

    isAccountActivated() {
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherAccountService.isAccountActivated().subscribe(
            ( isAccountActivated: boolean ) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if ( this.isShowEmailVerificationPopup ) {
                    this.setEmailVerificationPopupConfiguration();
                    this.paymentSummary = new PaymentSummary(0, 0, 0, 0, 0, 0, 0, 0, 0);
                    this.paymentProcessSummary = new PaymentProcessSummary(0, null);
                } else {
                    this.initPaymentData();
                }
            }
        );
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = "Please confirm your email";
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = "Resend Activation Link";
        const message: { [key: string]: string } = {};
        message[localizationEmailVerificationSupportPageParameterName] = supportPage;
        this.localizationService.localizeWithParameters( localizationStringEmailVerificationMessage, message ).subscribe(
            ( localizedString: string ) => {
                this.emailVerificationPopupConfiguration.messageWithInnerHtml = localizedString;
            }
        );
    }

    resendActivationLinkEmail() {
        this.isLoading = true;
        if(!this.selectedCountry.value) return;
        this.authService.resendActivationLinkByEmail( this.email, this.selectedCountry.value ).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
            }
        );
    }

    initPaymentData() {
        this.isLoading = true;
        this.isChecked = false;
        this.isDownloadAllow = false;
        forkJoin( [this.paymentsService.getPaymentSummary(),
            this.paymentsService.getProcessStageDetails(PaymentProcessType.REWARD_PENDING),
            this.countryService.isPendingFormerchantPayment(),
            this.paymentsService.getPayments(this.fromMonth, this.toMonth, this.invoiceNumber)] ).subscribe(
            ( [paymentSummary, paymentProcessSummary, isPendingForMerchantPayment, paymentDetails]: [any, any, boolean, any] ) => {
                this.paymentSummary = paymentSummary;
                this.paymentProcessSummary = paymentProcessSummary;
                this.availablePayment = paymentSummary.availablePayment;
                this.isPendingForMerchantPayment = isPendingForMerchantPayment;
                this.payments = paymentDetails;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            } );
    }

    updateTheMonthBeforeLastMonthOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.setMonthBeforeLastMonth();
        } );
    }

    setMonthBeforeLastMonth() {
        this.translateService.get( this.theMonthBeforeLastMonth ).subscribe( ( meaning: string ) => {
            this.theTranslatedMonthBeforeLastMonth = meaning;
        } );
    }

    searchPayments(): void {
        this.isLoading = true;
        this.isChecked = false;
        this.isDownloadAllow = false;
        this.paymentsService.getPayments(this.fromMonth, this.toMonth, this.invoiceNumber.trim()).subscribe(data => {
            this.payments = data;
            this.isLoading = false;
        },
        error => {
            this.isLoading = false;
        });
    }

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails: MinimumPaymentDetails) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number(minimumPaymentDetails.minimumAmount);
            }
        );
    }

    toggleCheckItem(invoiceNumber: string, event: any): void {
        this.setIsCheckPaymentsByInvoiceId(invoiceNumber, event.target.checked);
        this.isDownloadAllow = this.getCheckedList().some(item => item === true);
        this.checkAndUnCheckAll();
    }

    download(): void {
        this.isLoading = true;
        let targetInvoiceNumbers: string[] = this.createTargetInvoiceNumbers();
        this.paymentsService.downloadInvoice(targetInvoiceNumbers).subscribe(
            result => {
                this.isLoading = false;
            },
            error => {
                this.alertDownloadFailed = !this.alertDownloadFailed;
                this.isLoading = false;
                this.isFailed = true;
            }
        );
    }

    createTargetInvoiceNumbers(): string[] {
        return this.payments.filter(payment => payment.isCheck === true).map(payment => payment.invoiceNumber);
    }

    initMonthRangePicker() {
        this.fromMonth = this.momentService.getMonthMonthsBefore(monthlyReportDefaultFromMonthsBefore);
        this.toMonth = this.momentService.getMonthToday();
        this.monthRangePicker = this.dateRangePickerService.generateMonthRangePickerOptions(this.fromMonth, this.toMonth);
    }

    onMonthRangeSelected(momentRange: any) {
        this.fromMonth = this.momentService.formatMonth(momentRange.start);
        this.toMonth = this.momentService.formatMonth(momentRange.end);
    }

    showPopupInvoiceDetails(invoiceNumber: string) {
        this.isLoading = true;
        this.paymentsService.getInvoiceDetail(invoiceNumber).subscribe(
            result => {
                this.isLoading = false;
                const dialogRef = this.dialog.open(InvoiceDetailsComponent);
                dialogRef.componentInstance.invoiceDetail = result;
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
            }
        );
    }

    showPopupPaymentProcessStageDetails(type: PaymentProcessType, needValidateRewardValue: number) {
        if (type && needValidateRewardValue > 0) {
            this.isLoading = true;
            this.paymentsService.getProcessStageDetails(type).subscribe(
                result => {
                    this.isLoading = false;
                    this.openProcessStageDetails(result, type);
                }, error => {
                    this.isLoading = false;
                    this.isFailed = true;
                }
            );
        }
    }

    openProcessStageDetails(paymentProcessSummary: PaymentProcessSummary, type: PaymentProcessType) {
        const dialogRef = this.dialog.open(ProcessStageDetailsComponent);
        dialogRef.componentInstance.paymentProcessSummary = paymentProcessSummary;
        this.setPaymentProcessStageDetailsTitle(dialogRef, type);
    }

    setPaymentProcessStageDetailsTitle( dialogRef: any, type: PaymentProcessType ) {
        if ( type == PaymentProcessType.BALANCE_FORWARDED_FROM ) {
            let message: { [key: string]: string } = {};
            message["month"] = this.theTranslatedMonthBeforeLastMonth;
            this.translateService.get( PaymentProcessStageDetailTitles.BALANCE_FORWARDED_FROM, message ).subscribe( value => {
                dialogRef.componentInstance.title = value;
            } );
        } else if ( PaymentProcessStageDetailTitles[type] ) {
            dialogRef.componentInstance.title = PaymentProcessStageDetailTitles[type];
        } else {
            dialogRef.componentInstance.title = "undefined";
        }
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        }
    }

    getProgress(): number {
        if (this.availablePayment > 0) {
            const percent = this.availablePayment / this.paymentMinimumAmount * 100;
            if (percent > 5)
                return percent;
            else {
                return 5;
            }
        } else {
            return 0;
        }
    }

    checkUncheckAll( event: any ): void {
        if ( event.target.checked == true ) {
            this.isChecked = true;
            this.isDownloadAllow = true;
            this.setIsCheckPaymentsBy( true );
        } else {
            this.isChecked = false;
            this.isDownloadAllow = false;
            this.setIsCheckPaymentsBy( false );
        }
    }

    checkBankAccount() {
        this.bankAccountService.getBankAccount().subscribe(
            ( bankAccount: BankAccount ) => {
                if ( bankAccount && bankAccount.bankId && bankAccount.bankName && bankAccount.branchName && bankAccount.zipCode && bankAccount.address
                    && bankAccount.currency && bankAccount.accountHolderName && bankAccount.accountNumber ) {
                    this.shouldShowUpdateBankAccountAlert = false;
                } else {
                    this.shouldShowUpdateBankAccountAlert = true;
                }
            },
            error => {
                this.shouldShowUpdateBankAccountAlert = true;
            }
        );
    }

    checkAndUnCheckAll(): void {
        const checks = this.getCheckedList();
        const countingIsChecked = checks.filter( item => item === true ).length;
        this.isChecked = checks.every( v => v === true ) && countingIsChecked === this.payments.length;
    }

    getCheckedList() {
        return this.payments.map( payment => payment.isCheck );
    }

    setIsCheckPaymentsByInvoiceId( invoiceId: string, hasChecked: boolean ): void {
        this.payments.forEach( payment => {
            if ( payment.invoiceNumber === invoiceId ) {
                payment.isCheck = hasChecked;
            }
        } );
    }

    setIsCheckPaymentsBy( hasChecked: boolean ): void {
        this.payments.forEach( payment => {
            payment.isCheck = hasChecked;
        } );
    }

    setEmail() {
        this.publisherAccountService.getEmail().subscribe(
          ( email: string ) => {
              this.email.email = email;
          },
          error => {
          }
        );
    }

    getCountryCode() {
        this.isLoading = true;
        this.countryService.getPublisherCountryCode().subscribe({
            next: ( countryCode: string ) => {
                this.selectedCountry = new Item(countryCode, countryCode);
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }
}

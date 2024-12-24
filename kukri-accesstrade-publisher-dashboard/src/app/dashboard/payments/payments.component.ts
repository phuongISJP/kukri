import { Component, OnDestroy, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    AuthService,
    CountryService,
    datePipeDateFormat,
    DateRangePickerService,
    DeviceService,
    EmailCountryCode,
    Item,
    LocalizationService,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    MomentService,
    Payment,
    PAYMENT_TO_BE_PAID_TOOLTIP_DESCRIPTION,
    PaymentProcessSummary,
    PaymentsService,
    PaymentSummary,
    PopupConfiguration,
    PublisherAccountService,
    reportRangeLabels,
    ResponseStatusCodes,
    SearchInvoiceEvent,
    supportPage,
    UserCurrencies,
    yearMonthPipeFormat
} from '../../shared';

import { MatDialog } from '@angular/material';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';
import {
    ProcessStageComponent as ProcessStageDetailsComponent
} from './process-stage-details/process-stage-details.component';
import { TranslateService } from '@ngx-translate/core';
import { PaymentProcessType } from 'src/app/shared/models/payments/payment-process.model';
import * as moment from 'moment';
import { Subscription } from 'rxjs/Subscription';

const localizationStringEmailVerificationMessage = 'emailVerificationMessage';
const localizationEmailVerificationSupportPageParameterName = 'supportPage';

@Component( {
    templateUrl: 'payments.component.html',
    styleUrls: ['payments.component.scss'],
} )

export class PaymentsComponent implements OnInit, OnDestroy {
    payments: Payment[];
    datePipeDateFormat: string = datePipeDateFormat;
    yearMonthPipeFormat: string = yearMonthPipeFormat;
    alertDownloadFailed = true;
    isDownloadAllow = false;
    publisherCurrency: string;
    paymentMinimumAmount: number;
    availablePayment = 0;
    paymentSummary: PaymentSummary;
    paymentProcessSummary: PaymentProcessSummary;
    dateRangeValues = this.dateRangePickerService.reportRanges;

    isLoading: boolean;
    showLoadingBtn: boolean;
    isFailed: boolean;
    fromMonth = '';
    toMonth = '';
    invoiceNumber = '';
    currentPage = 1;
    theTranslatedMonthBeforeLastMonth = '';
    theMonthBeforeLastMonth = '';
    isChecked = false;
    twoMonthsAgo = 2;
    isPendingForMerchantPayment = false;

    shouldShowUpdateBankAccountAlert = false;
    paymentProcessType = PaymentProcessType;

    emailVerificationPopupConfiguration: PopupConfiguration;
    isShowEmailVerificationPopup = false;
    isIncorrectEmail: boolean;
    isResendActivationLinkSuccess: boolean;
    isBadRequest: boolean;
    minimumInternationalPayment: number;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    emailCountryCode: EmailCountryCode = new EmailCountryCode();
    protected readonly window = window;
    PAYMENT_TO_BE_PAID_TOOLTIP_DESCRIPTION = PAYMENT_TO_BE_PAID_TOOLTIP_DESCRIPTION;
    isMobile = false;
    isSearching = false;
    selectedDateTags: any;
    isMobileSubscription: Subscription;

    constructor(
        private paymentsService: PaymentsService,
        private momentService: MomentService,
        private countryService: CountryService,
        private dialog: MatDialog,
        private translateService: TranslateService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private authService: AuthService,
        private dateRangePickerService: DateRangePickerService,
        private deviceService: DeviceService,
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
        this.getEmailCountryCode();
        this.deviceService.isMobile$.subscribe( isMobile => {
            this.isMobile = isMobile;
        } );
    }

    isAccountActivated() {
        this.paymentSummary = new PaymentSummary( 0, 0, 0, 0, 0 );
        this.paymentProcessSummary = new PaymentProcessSummary( 0, null );
        this.emailVerificationPopupConfiguration = new PopupConfiguration();
        this.publisherAccountService.isAccountActivated().subscribe(
            ( isAccountActivated: boolean ) => {
                this.isShowEmailVerificationPopup = !isAccountActivated;
                if ( this.isShowEmailVerificationPopup ) {
                    this.disableScrollingForBody();
                    this.setEmailVerificationPopupConfiguration();
                } else {
                    this.initPaymentData();
                }
            }
        );
    }

    ngOnDestroy() {
        if ( this.isMobileSubscription ) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    setEmailVerificationPopupConfiguration() {
        this.emailVerificationPopupConfiguration.title = 'Please confirm your email';
        this.emailVerificationPopupConfiguration.actionConfirmationButtonName = 'Resend Activation Link';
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
        this.authService.resendActivationLinkBy( this.emailCountryCode ).subscribe(
            success => {
                this.isResendActivationLinkSuccess = true;
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
                this.isShowEmailVerificationPopup = false;
                this.enableScrollingForBody();
            }
        );
    }

    initPaymentData() {
        this.isLoading = true;
        this.isChecked = false;
        this.isDownloadAllow = false;
        forkJoin( [this.paymentsService.getPaymentSummary(),
            this.countryService.isPendingFormerchantPayment(),
            this.paymentsService.getPayments(this.fromMonth, this.toMonth, this.invoiceNumber)] ).subscribe(
            ( [paymentSummary, isPendingForMerchantPayment, paymentDetails]: any[] ) => {
                const fromDate = moment(this.fromMonth).format('YYYY, MMM');
                const toDate = moment(this.toMonth).format('YYYY, MMM');
                this.selectedDateTags = [
                    new Item(`${fromDate} ~ ${toDate}`)
                ];
                this.paymentSummary = paymentSummary;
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

    searchPayments( event: SearchInvoiceEvent ): void {
        this.isSearching = true;
        this.isChecked = false;
        this.isDownloadAllow = false;
        const fromDate = moment(event.fromDate).format('YYYY, MMM');
        const toDate = moment(event.toDate).format('YYYY, MMM');
        this.selectedDateTags = [
            new Item(`${fromDate} ~ ${toDate}`)
        ];
        this.paymentsService.getPayments(event.fromDate, event.toDate, event.invoiceNumber.toString().trim()).subscribe(data => {
            this.payments = data;
            this.isSearching = false;
        },
        error => {
            this.isSearching = false;
        });
    }

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number(minimumPaymentDetails.minimumAmount);
                this.setMinimumPaymentTooltip(this.publisherCurrency);
            }
        );
    }

    toggleCheckItem(invoiceNumber: string, event: any): void {
        this.setIsCheckPaymentsByInvoiceId(invoiceNumber, event.target.checked);
        this.isDownloadAllow = this.getCheckedList().some(item => item === true);
        this.checkAndUnCheckAll();
    }

    download(): void {
        this.showLoadingBtn = true;
        const targetInvoiceNumbers: string[] = this.createTargetInvoiceNumbers();
        this.paymentsService.downloadInvoice(targetInvoiceNumbers).subscribe(
            result => {
                this.showLoadingBtn = false;
            },
            error => {
                this.alertDownloadFailed = !this.alertDownloadFailed;
                this.showLoadingBtn = false;
                this.isFailed = true;
            }
        );
    }

    createTargetInvoiceNumbers(): string[] {
        return this.payments.filter(payment => payment.isCheck === true).map(payment => payment.invoiceNumber);
    }

    initMonthRangePicker() {
        const from = this.dateRangeValues[reportRangeLabels[0]][0];
        const to = this.dateRangeValues[reportRangeLabels[0]][1];
        this.fromMonth = this.momentService.formatMonth(from);
        this.toMonth = this.momentService.formatMonth(to);
    }

    showPopupInvoiceDetails(invoiceNumber: string) {
        this.isLoading = true;
        this.disableScrollingForBody();
        const configForMobile = {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container'
        };
        this.paymentsService.getInvoiceDetail(invoiceNumber).subscribe(
            result => {
                this.isLoading = false;
                const dialogRef = this.dialog.open(InvoiceDetailsComponent, this.isMobile ? configForMobile : {});
                dialogRef.componentInstance.invoiceDetail = result;
                dialogRef.afterClosed().subscribe(() => {
                    this.enableScrollingForBody();
                });
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
                this.enableScrollingForBody();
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

    openProcessStageDetails(paymentProcessSummary: any, type: PaymentProcessType) {
        this.disableScrollingForBody();
        const mobileConfig = {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container'
        };
        const dialogRef = this.dialog.open(ProcessStageDetailsComponent, this.isMobile ? mobileConfig : {});
        if (type === PaymentProcessType.REWARD_BEING_PROCESSED_PAYMENT) {
            dialogRef.componentInstance.paymentInProcess = paymentProcessSummary;
        } else {
            dialogRef.componentInstance.paymentProcessSummary = paymentProcessSummary;
        }
        this.setPaymentProcessStageDetailsTitle(dialogRef, type);
        dialogRef.afterClosed().subscribe(() => {
            this.enableScrollingForBody();
        });
    }

    setPaymentProcessStageDetailsTitle( dialogRef: any, type: PaymentProcessType ) {
        dialogRef.componentInstance.title = this.localizationService.localize(this.paymentProcessType[type]);
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        };
    }

    getProgress(): number {
        if (this.availablePayment > 0) {
            const percent = this.availablePayment / this.paymentMinimumAmount * 100;
            if ( percent > 5 ) {
                return percent;
            } else {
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
        this.publisherAccountService.accountSettingsChecking().subscribe({
            next: ( response: any ) => {
                this.shouldShowUpdateBankAccountAlert = !response.isBankAccountValid;
            }
        });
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

    getEmailCountryCode() {
        this.isLoading = true;
        forkJoin([this.countryService.getPublisherCountryCode(), this.publisherAccountService.getEmail()]).subscribe({
            next: ([countryCode, email] ) => {
                this.emailCountryCode = new EmailCountryCode(email, countryCode);
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            },
        });
    }
    setMinimumPaymentTooltip(currency: string): void {
        switch (currency) {
            case UserCurrencies.IDR:
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
                break;
            case UserCurrencies.SGD:
                this.minimumInternationalPayment = MinimumPayment.SG_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_SG;
                break;
            case UserCurrencies.MYR:
                this.minimumInternationalPayment = MinimumPayment.MY_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_MY;
                break;
            case UserCurrencies.THB:
                this.minimumInternationalPayment = MinimumPayment.TH_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_TH;
                break;
            default:
                this.minimumInternationalPayment = MinimumPayment.ID_INTERNATIONAL;
                this.minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
        }
    }

    private disableScrollingForBody() {
        document.body.classList.add('no-scroll');
    }

    private enableScrollingForBody() {
        document.body.classList.remove('no-scroll');
    }

}

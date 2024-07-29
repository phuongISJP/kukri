import { Component, OnInit } from "@angular/core";
import {
    MIN_PAYMENT_TOOLTIP_ID, MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG, MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    UserCurrencies
} from "../../constants";
import { MinimumPaymentDetails } from "../../models";
import { CountryService, PaymentsService } from "../../services";

@Component({
    selector: 'at-minimum-payment',
    templateUrl: './minimum-payment.component.html',
    styleUrls: ['./minimum-payment.component.scss']
})
export class MinimumPaymentComponent implements OnInit {
    percent = 0;
    availablePayment = 0;
    paymentMinimumAmount = 0;
    publisherCurrency: string;
    countryCode: string;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    minimumInternalPayment: number;
    minimumInternationalPayment: number;


    constructor(
        private countryService: CountryService,
        private paymentService: PaymentsService,
    ) { }

    ngOnInit(): void {
        this.getMinimumPaymentDetails();
        this.paymentService.getPaymentSummary().subscribe({
            next: (paymentSummary) => {
                this.availablePayment = paymentSummary.availablePayment;
            },
            error: (err) => {
            },
        });
    }

    getProcess = () => {
        if (this.availablePayment > 0) {
            this.percent = this.availablePayment / this.paymentMinimumAmount * 100;
            return Math.round(this.percent);
        }
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        };
    }

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails: MinimumPaymentDetails) => {
                this.publisherCurrency = minimumPaymentDetails.currency;
                this.paymentMinimumAmount = Number(minimumPaymentDetails.minimumAmount);
                this.setMinimumPaymentTooltip(this.publisherCurrency);
            }
        );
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

}
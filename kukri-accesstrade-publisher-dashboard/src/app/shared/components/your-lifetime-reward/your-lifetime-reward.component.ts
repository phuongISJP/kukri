import { Component, OnInit } from '@angular/core';
import { PaymentProcessSummary, PaymentSummary } from '../../models';
import {
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    UserCurrencies
} from '../../constants';
import { CountryService, PaymentsService } from '../../services';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component( {
    selector: 'your-lifetime-reward',
    templateUrl: './your-lifetime-reward.component.html',
    styleUrls: ['./your-lifetime-reward.component.scss']
} )
export class YourLifetimeRewardComponent implements OnInit {
    paymentSummary: PaymentSummary;
    publisherCurrency: string;
    paymentMinimumAmount: number;
    availablePayment: number;
    minimumPaymentTooltip = MIN_PAYMENT_TOOLTIP_ID;
    minimumInternationalPayment: number;
    isMobile = false;

    constructor(
        private countryService: CountryService,
        private paymentsService: PaymentsService
    ) {
        this.isMobile = window.innerWidth <= 768;
    }

    ngOnInit(): void {
        this.initPaymentData();
    }

    initPaymentData() {
        forkJoin( [this.paymentsService.getPaymentSummary(), this.countryService.getMinimumPaymentDetails()] ).subscribe(
            ( [paymentSummary, minimumPayment]: any[] ) => {
                this.paymentSummary = paymentSummary;
                this.availablePayment = paymentSummary.availablePayment;
                this.publisherCurrency = minimumPayment.currency;
                this.paymentMinimumAmount = Number( minimumPayment.minimumAmount );
                this.setMinimumPaymentTooltip( this.publisherCurrency );
            });
    }

    getProgressBarClass(): any {
        return {
            'progress-bar-success': this.availablePayment >= this.paymentMinimumAmount,
            'progress-bar-warning': this.availablePayment < this.paymentMinimumAmount,
        };
    }

    getProgress(): number {
        if ( this.availablePayment > 0 ) {
            return this.availablePayment / this.paymentMinimumAmount * 100;
        } else {
            return 0;
        }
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

    getMinimumPaymentDetails(): void {
        this.countryService.getMinimumPaymentDetails().subscribe(
            (minimumPaymentDetails) => {

            }
        );
    }

}

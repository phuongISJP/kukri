import { Component } from '@angular/core';

import {
    EmailService,
    PaymentsService,
    MomentService,
    DateRangePickerService,
    LocalizationService
} from '../../shared/services';
import { SupportInquiry, Payment, Month } from '../../shared/models';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import { env } from '../../../environments/environment';
import {
    PaymentStatus,
    monthlyReportDefaultFromMonthsBefore,
    datePipeMonthFormat,
    PaymentLocalizationNames,
    PaymentLocalizationParameterNames
} from '../../shared/constants'

@Component( {
    templateUrl: 'support.component.html'
})

export class SupportComponent {

    support: SupportInquiry = new SupportInquiry();
    payments: Payment[];
    minimumAmount: number = env.minimumAmount;
    paymentStatus = PaymentStatus;
    isProblemReported: boolean;
    isPaymentRequested: boolean;
    isPaymentConfirmed: boolean;
    hasReportedProblem: boolean;
    reportedProblemMonth: string;
    datePipeMonthFormat: string = datePipeMonthFormat;
    checkOptions:  { [month: string]: boolean; } = {};
    errorMessage: string;
    isDownloadAllow: boolean = false;
    monthRangePicker: any;
    // Others
    isLoading: boolean;
    isFailed: boolean;
    fromMonth: string = "";
    toMonth: string = "";
    constructor(
        //private emailService: EmailService,
        private paymentsService: PaymentsService,
        private thousandsSeparatorPipe: ThousandsSeparatorPipe,
        private momentService: MomentService,
        private localizationService: LocalizationService,
        private dateRangePickerService: DateRangePickerService ) {
    }
    
    onSubmit () {
        alert('param '+this.support.inquiry+' , '+this.support.message);

        // this.emailService.sendSupportEmail(this.support).subscribe(
        //     // (status: boolean) => {
        //     //     alert('Success');
        //     // },
        //     // error => {
        //     //     alert('Failed');
        //     // }
        // );
    } 

}

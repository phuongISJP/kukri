import { Component } from '@angular/core';

import {
    PaymentsService,
    MomentService,
    DateRangePickerService,
    LocalizationService
} from '../../shared/services';
import { Payment, Month } from '../../shared/models';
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
        private paymentsService: PaymentsService,
        private thousandsSeparatorPipe: ThousandsSeparatorPipe,
        private momentService: MomentService,
        private localizationService: LocalizationService,
        private dateRangePickerService: DateRangePickerService ) {
    }
    
    onSubmit (inquiry, message) {
        this._emailService.sendEmail({
          from: 'Mailgun Sandbox <postmaster@sandboxXXXXXXXXXXXXXXXXXXXXX.mailgun.org>',
          to: 'g_chong@interspace.ne.jp',//env.supportTeamEmailAddress,
          name: 'ACCESSTRADE Inquiry',
          text: message,
        })
        .subscribe(
          () => {},
          err => console.log(err)
        );
      } 

}

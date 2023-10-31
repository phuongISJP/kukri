import {Component, OnInit} from "@angular/core";
import {
    PaymentInProcessState,
    PaymentProcessSummary
} from '../../../shared';
import * as moment from 'moment';

@Component({
    templateUrl: 'process-stage-details.component.html',
    styleUrls: ['process-stage-details.component.scss']
})
export class ProcessStageComponent {

    paymentProcessSummary: PaymentProcessSummary;
    paymentInProcess: PaymentInProcessState;
    title = 'Reward Pending for Approval';

    convertMonth(month: number, year: number): string {
        const monthString = `${month}-${year}`;
        moment(monthString, 'M-YYYY').format('MMM YYYY');
        return moment(monthString, 'M-YYYY').format('MMM YYYY');
    }
}

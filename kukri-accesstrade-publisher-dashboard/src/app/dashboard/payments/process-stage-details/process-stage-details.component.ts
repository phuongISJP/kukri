import { Component, ViewEncapsulation, OnInit } from "@angular/core";
import {
    PaymentProcessSummary
} from '../../../shared/models';
@Component({
    templateUrl: 'process-stage-details.component.html',
})
export class ProcessStageComponent{

    paymentProcessSummary: PaymentProcessSummary;
    title: string = "Reward Pending for Approval";
}
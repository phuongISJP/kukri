import { Component, ViewEncapsulation, OnInit } from "@angular/core";
import { Payment } from "src/app";
import {
    datePipeDateFormat,
} from '../../../shared/constants'
@Component({
    templateUrl: 'invoice-details.component.html',
})
export class InvoiceDetailsComponent{

    payment: Payment;
    datePipeDateFormat: string = datePipeDateFormat;
}
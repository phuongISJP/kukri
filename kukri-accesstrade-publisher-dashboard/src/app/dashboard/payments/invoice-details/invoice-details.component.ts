import { Component, ViewEncapsulation, OnInit } from "@angular/core";
import { InvoiceDetail } from "src/app/shared/models/payments/invoice-detail.model";
import {
    datePipeMonthFormat,
} from '../../../shared/constants'
@Component({
    templateUrl: 'invoice-details.component.html',
})
export class InvoiceDetailsComponent{

    invoiceDetail: InvoiceDetail;
    datePipeMonthFormat: string = datePipeMonthFormat;
}
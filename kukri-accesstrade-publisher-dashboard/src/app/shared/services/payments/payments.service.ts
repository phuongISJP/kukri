import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import 'rxjs/Rx' ;
import {
    ApiService,
    LocalStorageService,
    MomentService
} from '../common';
import { Payment, PaymentSummary, CampaignConversionsPending, CampaignReward } from '../../models';
import { excelFileMIMEType, zipFileMIMEType } from "../../constants/";
import { CampaignRewardDetail } from '../../models/payments/campaign-reward-detail.model';
import { InvoiceDetail } from '../../models/payments/invoice-detail.model';

@Injectable()
export class PaymentsService {

    constructor( private apiService: ApiService,
            private localStorageService: LocalStorageService,
            private momentService: MomentService) { }

    /**
     * Find the publisher payments by parameter.
     * @param fromMonth string fromMonth - the start month of target payments
     * @param toMonth - the end month of target payments
     * @param invoiceNumber - the invoice number of target payments
     * @param currency - the currency of target payments
     * @returns {Observable<any>} the publisher payments by parameter
     */
    getPayments(fromMonth: string, toMonth: string, invoiceNumber: string, currency: string): Observable<Payment[]> {
        return this.apiService.getData( `/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}&invoiceNumber=${invoiceNumber}&currency=${currency}` );
    }

    /**
     * Download invoice with chosen date periods.
     * @param {string[]} targetInvoiceNumbers - download target dates
     * @returns {Observable<any>}
     */
    downloadInvoice( targetInvoiceNumbers: string[] ): Observable<any> {
        let fileName: string = '';
        let fileMIMEType: string = '';
        if ( targetInvoiceNumbers.length > 1 ) {
            fileName = this.createZipFileName();
            fileMIMEType = zipFileMIMEType;
        } else {
            fileName = this.createExcelFileName( targetInvoiceNumbers[0] );
            fileMIMEType = excelFileMIMEType;
        }
        return this.apiService.getBinaryFileData(`/v1/publishers/me/payment/invoice?targetInvoiceNumbers=${targetInvoiceNumbers.join("|")}`, fileName, fileMIMEType);
    }

    /**
     * Made public for testing.
     */
    createZipFileName(): string {
        let localDateTime = this.momentService.getDateTimeWithTimezone(
                this.localStorageService.getStringItem('zoneId') );
        let dateTime = this.momentService.formatDate(
                localDateTime, this.momentService.dateTimeFormat);
        return `Invoice_Receipt_${dateTime}.zip`;
    }

    /**
     * Made public for testing.
     */
    createExcelFileName(targetDate: string): string {
        let date = this.momentService.formatDate(
                this.momentService.getMomentDate( targetDate ), this.momentService.dateFormat );
        let accountId = this.localStorageService.getStringItem( 'accountId' );
        return `Invoice_Receipt_${date}_publisher_${accountId}.xls`;
    }

    /**
     * Finds a payment summary data.
     *
     * @returns a payment summary data
     */
    getPaymentSummary(): Observable<PaymentSummary> {
        return this.apiService.getData( '/v1/publishers/me/payment-summary' );
    }

    /**
     * Finds a campaign conversion pending data.
     *
     * @returns a campaign conversion pending data
     */
    getCampaignConversionsPending(): Observable<CampaignConversionsPending> {
        return this.apiService.getData( '/v1/publishers/me/payment/campaign-conversions-pending' );
    }

    /**
     * Finds a invoice detail data.
     *
     * @returns a invoice detail data
     */
    getInvoiceDetail(invoiceId: string, currency: string): Observable<InvoiceDetail> {
        return this.apiService.getData( `/v1/publishers/me/payment/invoice-detail?invoiceId=${invoiceId}&currency=${currency}`);
    }
}

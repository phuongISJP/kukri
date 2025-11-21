/**
 * Model for async export of conversion reports
 * Used to structure parameters for asynchronous conversion report generation
 */
export class ConversionReportAsyncExport {
    public fromDate: any;

    public toDate: any;

    public periodBase: string;

    public conversionStatuses: string[] = [];

    public campaignIds: number[] = [];

    public siteIds: number[] = [];

    public invoiceNumber: string;

    public locale: string;

    public isPendingForMerchantPayment: boolean;

    public isMerchantPaymentApproved: boolean;

    public selectedFields: string[] = [];

    constructor(fromDate: string, toDate: string) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}
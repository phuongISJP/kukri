export class ConversionReportAsyncExport {
    public fromDate: any;
    public toDate: any;
    public periodBase: string;
    public conversionStatuses: string[] =[];
    public campaignIds: number[] = [];
    public siteIds: number[] = [];
    public invoiceNumber: string;
    public locale: string;
    public isPendingForMerchantPayment: boolean;
    public isMerchantPaymentApproved: boolean;

    constructor( fromDate: string, toDate: string ) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}
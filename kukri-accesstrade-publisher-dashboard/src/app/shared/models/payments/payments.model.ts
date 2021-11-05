export class Payment {

    public invoiceNumber: string;
    public approvedMonth: string;
    public rewardApproved: number;
    public vat: number;
    public wht: number;
    public paidAmount: number;
    public paidDate: string;
    public currency: string;

    constructor(invoiceNumber: string,
        approvedMonth: string,
        rewardApproved: number,
        wht: number,
        vat: number,
        paidAmount: number,
        paidDate: string,
    ) {
        this.wht = wht;
        this.paidAmount = paidAmount;
        this.paidDate = paidDate;
        this.invoiceNumber = invoiceNumber;
        this.vat = vat;
        this.approvedMonth = approvedMonth;
        this.rewardApproved = rewardApproved;
    }
}
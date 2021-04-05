export class Payment {

    public rewardApprovedMonth: string;
    public wht: number;
    public vat: number;
    public totalAmount: number;
    public amount: number;
    public unpaidAmount: number;
    public paidAmount: number;
    public status: string;
    public paymentDate: string;
    public isLastUnpaid: boolean;
    public isLastPaid: boolean;
    public invoiceNumber: string;
    public currency: string;

    constructor(rewardApprovedMonth: string,
            wht: number,
            vat: number,
            totalAmount: number,
            amount: number,
            unpaidAmount: number,
            paidAmount: number,
            status: string,
            paymentDate: string,
            isLastUnpaid: boolean,
            isLastPaid: boolean,
            invoiceNumber: string,
            currency: string ) {
        this.rewardApprovedMonth = rewardApprovedMonth;
        this.wht = wht;
        this.totalAmount = totalAmount;
        this.amount = amount;
        this.unpaidAmount = unpaidAmount;
        this.paidAmount = paidAmount;
        this.status = status;
        this.paymentDate = paymentDate;
        this.isLastUnpaid = isLastUnpaid;
        this.isLastPaid = isLastPaid;
        this.invoiceNumber = invoiceNumber;
        this.vat = vat;
        this.currency = currency;
    }

}
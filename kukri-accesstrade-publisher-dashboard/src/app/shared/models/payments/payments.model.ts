export class Payment {

    public rewardApprovedMonth: string;
    public wht: number;
    public vat: number;
    public totalAmount: number;
    public amount: number;
    public unpaidAmount: number;
    public paidAmount: number;
    public status: string;
    public paymentMonth: string;
    public isLastUnpaid: boolean;
    public isLastPaid: boolean;
    public invoiceNo: string;

    constructor(rewardApprovedMonth: string,
            wht: number,
            vat: number,
            totalAmount: number,
            amount: number,
            unpaidAmount: number,
            paidAmount: number,
            status: string,
            paymentMonth: string,
            isLastUnpaid: boolean,
            isLastPaid: boolean,
            invoiceNo: string) {
        this.rewardApprovedMonth = rewardApprovedMonth;
        this.wht = wht;
        this.totalAmount = totalAmount;
        this.amount = amount;
        this.unpaidAmount = unpaidAmount;
        this.paidAmount = paidAmount;
        this.status = status;
        this.paymentMonth = paymentMonth;
        this.isLastUnpaid = isLastUnpaid;
        this.isLastPaid = isLastPaid;
        this.invoiceNo = invoiceNo;
        this.vat = vat;
    }
  
}
import { DatePeriod } from './date-period.model';

export class Payment {

    public isCheck: boolean;
    public invoiceNumber: string;
    public rewardApprovedMonthPeriod: DatePeriod;
    public totalAmount: number;
    public vat: number;
    public wht: number;
    public paidAmount: number;
    public paymentDate: string;

    constructor( isCheck: boolean,
                 invoiceNumber: string,
                 rewardApprovedMonthPeriod: any,
                 totalAmount: number,
                 wht: number,
                 vat: number,
                 paidAmount: number,
                 paymentDate: string,
    ) {
        this.isCheck = isCheck;
        this.wht = wht;
        this.paidAmount = paidAmount;
        this.paymentDate = paymentDate;
        this.invoiceNumber = invoiceNumber;
        this.vat = vat;
        this.rewardApprovedMonthPeriod = rewardApprovedMonthPeriod;
        this.totalAmount = totalAmount;
    }
}
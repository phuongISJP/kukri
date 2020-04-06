export class Payment {
    public paidMonth: string;
    public paidAmount: number;

    constructor( paidMonth: string, paidAmount: number ) {
        this.paidMonth = paidMonth;
        this.paidAmount = paidAmount;
    }
}
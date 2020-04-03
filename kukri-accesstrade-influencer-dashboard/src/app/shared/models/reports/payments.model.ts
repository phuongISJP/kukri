export class Payment {

    public paidAmount: number;
    public paidMonth: string;

    constructor( paidAmount: number, paidMonth: string ) {
        this.paidAmount = paidAmount;
        this.paidMonth = paidMonth;
    }
}
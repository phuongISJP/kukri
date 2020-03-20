export class Payment {

    public paidAmount: number;
    public status: string;
    public paymentMonth: string;

    constructor( paidAmount: number,
            status: string,
            paymentMonth: string){
        this.paidAmount = paidAmount;
        this.status = status;
        this.paymentMonth = paymentMonth;
    }
}
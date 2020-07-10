export class PaymentMassUpdate {
    public readonly countryCode: string;
    public readonly paidDate: string;
    public invoiceNumbers: string[];

    constructor(countryCode: string, paidDate: string, invoiceNumbers: string[]) {
        this.countryCode = countryCode;
        this.paidDate = paidDate;
        this.invoiceNumbers = invoiceNumbers;
    }
}
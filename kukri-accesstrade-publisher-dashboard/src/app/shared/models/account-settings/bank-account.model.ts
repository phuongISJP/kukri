import { Currency } from './';

export class BankAccount {

    public bankId: number;
    public bankName: string;
    public yourBankName: string;
    public branchName: string;
    public accountNumber: string;
    public accountHolderName: string;
    public accountType: string;
    public bankPassbookImageName : string;
    public swiftBicCode: string;
    public currency: Currency;

    constructor() { }

}
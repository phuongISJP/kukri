import { Currency } from './';
import {Item} from "../common";

export class BankAccount {

    public bankId: number;
    public bankName: string;
    public branchName: string;
    public accountNumber: string;
    public accountHolderName: string;
    public accountType: string;
    public bankPassbookImageName : string;
    public swiftBicCode: string;
    public currency: Currency;
    public zipCode: string;
    public ifsc: string;
    public address: string;
    public domesticBankCode: string;
    public domesticBankCodeType: string;

    constructor() { }

}
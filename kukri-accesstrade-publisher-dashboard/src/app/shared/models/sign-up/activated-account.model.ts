export class ActivatedAccount {

    public constructor( accountId: number, countryCode: string ) {
        this.accountId = accountId;
        this.countryCode = countryCode;
    }

    public accountId: number;
    public countryCode: string;
}
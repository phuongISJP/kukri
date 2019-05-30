export class ActivatedAccount {

    public readonly accountId: number;
    public readonly countryCode: string;

    public constructor( accountId: number, countryCode: string ) {
        this.accountId = accountId;
        this.countryCode = countryCode;
    }
}
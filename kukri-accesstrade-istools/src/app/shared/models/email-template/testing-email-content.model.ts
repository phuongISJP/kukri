export class TestingEmailContent {
    public readonly countryCode: string;
    public readonly type: number;

    constructor( countryCode: string, type: number ) {
        this.countryCode = countryCode;
        this.type = type;
    }
}
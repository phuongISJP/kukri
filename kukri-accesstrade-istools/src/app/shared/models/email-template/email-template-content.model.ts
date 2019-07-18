export class EmailTemplateContent {
    public readonly subject: string;
    public readonly body: string;
    public readonly countryCode: string;
    public readonly type: number;

    constructor( subject: string, body: string, countryCode: string, type: number ) {
        this.subject = subject;
        this.body = body;
        this.countryCode = countryCode;
        this.type = type;
    }
}
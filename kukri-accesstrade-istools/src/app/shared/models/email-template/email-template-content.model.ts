export class EmailTemplateContent {
    public readonly subject: string;
    public readonly body: string;
    public readonly countryCode: string;
    public readonly type: number;
    public readonly format: string;

    constructor( subject: string, body: string, countryCode: string, type: number, format: string ) {
        this.subject = subject;
        this.body = body;
        this.countryCode = countryCode;
        this.type = type;
        this.format = format;
    }
}
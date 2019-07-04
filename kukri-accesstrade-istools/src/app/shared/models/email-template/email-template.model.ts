export class EmailTemplate {

    public readonly deliveryEnabled: boolean;
    public readonly subject: string;
    public readonly body: string;

    public constructor( deliveryEnabled: boolean, subject: string, body: string ) {
        this.deliveryEnabled = deliveryEnabled;
        this.subject = subject;
        this.body = body;
    }
}
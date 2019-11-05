import { EmailFormat } from "../../constants/email-template/email-format";

export class EmailTemplate {

    public readonly deliveryEnabled: boolean;
    public readonly emailFormat: string = EmailFormat.richText;
    public readonly subject: string;
    public readonly body: string;

    public constructor( deliveryEnabled: boolean, subject: string, body: string, format: string ) {
        this.deliveryEnabled = deliveryEnabled;
        this.emailFormat = format;
        this.subject = subject;
        this.body = body;
    }
}
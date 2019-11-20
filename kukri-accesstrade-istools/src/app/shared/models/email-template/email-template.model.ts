import { EmailTemplateFormat } from "../../constants/email-template/email-template-format";

export class EmailTemplate {

    public readonly deliveryEnabled: boolean;
    public readonly format: string = EmailTemplateFormat.richText;
    public readonly subject: string;
    public readonly body: string;

    public constructor( deliveryEnabled: boolean, subject: string, body: string, format: string ) {
        this.deliveryEnabled = deliveryEnabled;
        this.format = format;
        this.subject = subject;
        this.body = body;
    }
}
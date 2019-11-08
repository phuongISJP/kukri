import { EmailFormatTypes } from "../../constants/email-template/email-format-types";

export class EmailTemplate {

    public readonly deliveryEnabled: boolean;
    public readonly format: string = EmailFormatTypes.richText;
    public readonly subject: string;
    public readonly body: string;

    public constructor( deliveryEnabled: boolean, subject: string, body: string, format: string ) {
        this.deliveryEnabled = deliveryEnabled;
        this.format = format;
        this.subject = subject;
        this.body = body;
    }
}
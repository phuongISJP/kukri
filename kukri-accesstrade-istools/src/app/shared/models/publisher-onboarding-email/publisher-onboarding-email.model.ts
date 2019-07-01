export class PublisherOnboardingEmail {

    public isDelivery: boolean;
    public subject: string;
    public htmlBody: string;

    public constructor( isDelivery: boolean, subject: string, htmlBody: string ) {
        this.isDelivery = isDelivery;
        this.subject = subject;
        this.htmlBody = htmlBody;
    }
}
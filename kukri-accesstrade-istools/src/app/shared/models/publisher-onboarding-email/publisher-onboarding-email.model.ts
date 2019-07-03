export class PublisherOnboardingEmail {

    public deliveryEnabled: boolean;
    public subject: string;
    public body: string;

    public constructor( deliveryEnabled: boolean, subject: string, body: string ) {
        this.deliveryEnabled = deliveryEnabled;
        this.subject = subject;
        this.body = body;
    }
}
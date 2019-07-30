export class PublisherOnboardingEmailReport {

    public readonly emailType: string;
    public readonly sendCount: number;
    public readonly openCount: number;
    public readonly openRate: number;
    public readonly clickCount: number;
    public readonly clickRate: number;

    public constructor(emailType: string, sendCount: number, openCount: number, openRate: number,
            clickCount: number, clickRate: number) {
        this.emailType = emailType;
        this.sendCount = sendCount;
        this.openCount = openCount;
        this.openRate = openRate;
        this.clickCount = clickCount;
        this.clickRate = clickRate;
    }
}

export class CampaignBudgetCreationRequest {
    public campaignId: number;
    public budgetName: string;
    public month: string;
    public type: string;
    public cap: number;
    public status: string;
    public emailSenderLimit: number;

    constructor( campaignId: number, budgetName: string,  month: string, type: string,
     cap: number, status: string, emailSenderLimit: number) {
        this.campaignId = campaignId;
        this.budgetName = budgetName;
        this.month = month;
        this.type = type;
        this.cap = cap;
        this.status = status;
        this.emailSenderLimit = emailSenderLimit;
    }
}
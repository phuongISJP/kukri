export class CampaignBudget {

    id: number;
    name: string;
    month: string;
    type: string;
    cap: number;
    progress: number;
    status: string;
    emailSenderLimit: number;

    constructor(id: number,  name: string,  month: string, type: string, cap: number,
            progress: number, status: string, emailSenderLimit: number) {
        this.id = id;
        this.name = name;
        this.month = month;
        this.type = type;
        this.cap = cap;
        this.progress = progress;
        this.status = status;
        this.emailSenderLimit = emailSenderLimit;
    }
}
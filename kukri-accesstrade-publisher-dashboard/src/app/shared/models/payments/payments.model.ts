import { CampaignRewardDetail } from "./campaign-reward-detail.model";

export class Payment {

    public invoiceNumber: string;
    public rewardApprovedMonth: string;
    public totalAmount: number;
    public vat: number;
    public wht: number;
    public paidAmount: number;
    public paymentDate: string;
    public campaignRewardDetails: CampaignRewardDetail[];

    constructor(invoiceNumber: string,
        rewardApprovedMonth: string,
        totalAmount: number,
        wht: number,
        vat: number,
        paidAmount: number,
        paymentDate: string,
        campaignRewardDetails: CampaignRewardDetail[]
    ) {
        this.wht = wht;
        this.paidAmount = paidAmount;
        this.paymentDate = paymentDate;
        this.invoiceNumber = invoiceNumber;
        this.vat = vat;
        this.rewardApprovedMonth = rewardApprovedMonth;
        this.totalAmount = totalAmount;
        this.campaignRewardDetails = campaignRewardDetails;
    }
}
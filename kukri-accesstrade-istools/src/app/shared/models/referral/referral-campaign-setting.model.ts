import { ReferralActionModel } from "./referral-action.model";

export class ReferralCampaignSettingModel {
    countryCode: string = '';
    campaignId: number = 0;
    campaignName: string = 'Campaign Name';
    period: number = 0;
    refereeActions: ReferralActionModel[] = [];
}
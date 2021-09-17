import { ReferralActionModel } from "./referral-action.model";

export class ReferralCampaignSettingModel {
    countryCode: string = '';
    campaignId: number = 0;
    period: number = 0;
    isInfluencerReferralEnable: boolean = false;
    refereeActions: ReferralActionModel[] = [];
}
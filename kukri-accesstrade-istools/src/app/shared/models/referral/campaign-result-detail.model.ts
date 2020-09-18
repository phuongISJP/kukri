export const unSelectedValue = -1;
export class CampaignResultDetailModel {
    name: string;
    id: number;
    rewardType: string;

    constructor( name: string, id: number, rewardType: string ) {
        this.name = name;
        this.id = id;
        this.rewardType = rewardType;
    }
}

export enum RewardType {
    CPC,
    CPA_SALES,
    CPA_FIXED
}

export module RewardTypeModule {
    export const CPC = RewardType[RewardType.CPC];
    export const CPA_SALES = RewardType[RewardType.CPA_SALES];
    export const CPA_FIXED = RewardType[RewardType.CPA_FIXED];
}

export const emptyOption: CampaignResultDetailModel = new CampaignResultDetailModel( "-", unSelectedValue, null );
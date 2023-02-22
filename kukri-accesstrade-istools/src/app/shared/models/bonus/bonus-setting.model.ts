export class BonusSettingConditions {
    fromDate: string;
    toDate: string;
    statuses: string[];

    constructor(fromDate: string, toDate: string) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}

export class BonusSettingData {
    constructor(
        public bonusSettingId: number,
        public campaignId: number,
        public campaignName: string,
        public rewardTargetFrom: string,
        public rewardTargetTo: string,
        public durationType: string | null,
        public paymentBy: string,
        public budgetCap: number,
        public status: string
    ) {
    }
}

export interface BonusSettingDetails  {
    bonusType: string;
    campaignId: number;
    siteIds?: (number)[] | null;
    fromDate: string;
    toDate: string;
    paymentBy: string;
    bonusOn: string;
    budgetCap: number;
    calculationType: string;
    campaignName?: string | null;
    rewardTargetTo?: string | null;
    rewardTargetFrom?: string | null;
    durationType?: string | null;
    bonusSettingId?: number | null;
    settings?: (Settings)[] | null;
}
export interface Settings {
    greaterThanEqual: number;
    lessThan: number;
    publisherBonus: number;
    atBonus: number;
    merchantAgentBonus: number;
    publisherAgentBonus: number;
}

export class CreateBonusSettingConditions {
    rewardTargetMonthFrom: string;
    rewardTargetMonthTo: string;
}

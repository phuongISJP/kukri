export class BonusSettingConditions {
    fromDate: string;
    toDate: string;
    bonusType: string;
    campaignId?: number;
    siteIds?: number[];
    bonusSettingId?: number;
    statuses?: string[];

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
        public paymentBy: string,
        public budgetCap: number,
        public status: boolean,
        public durationType?: string | null
    ) {
    }
}

export class BonusSettingDetails  {
    bonusSettingId: number;
    bonusType: string;
    campaignId: number;
    fromDate: string;
    toDate: string;
    paymentBy: string;
    bonusOn: string;
    status: boolean;
    budgetCap: number;
    calculationType: string;
    settings: Settings[];
    siteIds: number[];
    campaignName?: string;
    durationType?: string;
}

export class CreateBonusSettingRequest {
    constructor(
        public bonusType: string,
        public campaignId: number,
        public siteIds: number[],
        public fromDate: string,
        public toDate: string,
        public paymentBy: string,
        public bonusOn: string,
        public budgetCap: number,
        public calculationType: string,
        public settings: Settings[],
    ) {
    }
}

export class UpdateBonusSettingRequest {
    constructor(
        public bonusSettingId: number,
        public bonusType: string,
        public campaignId: number,
        public siteIds: number[],
        public fromDate: string,
        public toDate: string,
        public durationType: string,
        public status: boolean,
        public paymentBy: string,
        public bonusOn: string,
        public budgetCap: number,
        public calculationType: string,
        public settings: Settings[],
    ) {
    }
}

export class Settings {
    constructor(
        public bonusSettingDetailsId = 0,
        public greaterThanEqual: number,
        public lessThan: number,
        public publisherBonus: number,
        public atBonus: number,
        public merchantAgentBonus: number,
        public publisherAgentBonus: number
    ) {
    }
}

export class BonusStatus {
    constructor(
        public value: string,
        public name: string,
        public checked: boolean
    ) {
    }
}

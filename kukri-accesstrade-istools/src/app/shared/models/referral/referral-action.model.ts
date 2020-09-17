import { unSelectedValue } from "./campaign-result-detail.model";

export class ReferralActionModel {
    id: string = '';
    action: string = '';
    start: number = 0;
    goal: number = 0;
    referrerResultId: number = unSelectedValue;
    refereeResultId: number = unSelectedValue;
    isActivated: boolean = false;

    constructor( actionName: string ) {
        this.action = actionName;
    }
}

export enum ReferralActionEnum {
    CLICKS,
    APPROVED_CONVERSIONS,
    APPROVED_PUBLISHER_REWARD,
}

export module ReferralActionModule {
    export const CLICKS = ReferralActionEnum[ReferralActionEnum.CLICKS];
    export const APPROVED_CONVERSIONS = ReferralActionEnum[ReferralActionEnum.APPROVED_CONVERSIONS];
    export const APPROVED_PUBLISHER_REWARD = ReferralActionEnum[ReferralActionEnum.APPROVED_PUBLISHER_REWARD];
}

export module ReferralActionElementName {
    export const referrerResultId = 'referrerResultId';
    export const refereeResultId = 'refereeResultId';
}
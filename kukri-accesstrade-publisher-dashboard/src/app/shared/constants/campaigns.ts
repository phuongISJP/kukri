/**
 *  Reward types
 */
export module rewardType {
    export const cpc: string = 'CPC';
    export const cpaFixed: string = 'CPA_FIXED';
    export const cpaSales: string = 'CPA_SALES';
};

/**
 *  Campaign types
 */
export const campaignTypes: string[] = ['CPC', 'CPL', 'CPA', 'CPS']

/**
 *  Affiliation statues
 */
export module affiliationStatus {
    export const unaffiliated: string ='NEW';
    export const approved: string = 'APPROVED';
    export const applying: string = 'APPLYING';
    export const rejected: string = 'REJECTED';
};
export const affiliationStatuses: string[] = [affiliationStatus.unaffiliated, affiliationStatus.approved, affiliationStatus.applying, affiliationStatus.rejected];
export module affiliationStatusIconClass {
    export const unaffiliated: string ='btn-success ion ion-star';
    export const applying: string = 'btn-primary ion-ios-clock';
    export const approved: string = 'btn-info ion-checkmark';
    export const rejected: string = 'btn-danger ion-close';
};
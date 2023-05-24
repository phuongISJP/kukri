export enum calculationType {
    NUMBER_OF_CONVERSIONS = "NUMBER_OF_CONVERSIONS",
    TOTAL_COMMISSION = "TOTAL_COMMISSION",
    PUBLISHER_COMMISSION = "PUBLISHER_COMMISSION",
    NUMBER_OF_CONVERSIONS_LABEL = 'Number of conversions',
    TOTAL_COMMISSION_LABEL = 'Total commission',
    PUBLISHER_COMMISSION_LABEL = 'Publisher commission',
}

export enum statuses {
    ACTIVE = "ACTIVE",
    DEACTIVE = "DEACTIVE",
    ACTIVE_LABEL = 'Active',
    DEACTIVE_LABEL = 'Deactive',
}

export module autoUpdateRankPopup {
    export const title: string = "Change Conversion Status";
    export const activeMessage: string = "Do you want to activate this setting?";

    export const deactiveMessage: string = "Do you want to deactivate this setting?";
    export const confirmButton: string = "Yes";
    export const cancelButton: string = "No";
    export const isActionConfirmationButtonLeft: boolean = false;
    export const xsW30: string = "text-center-xs buttons-xs w30-xs";
}

export module conversionUpdateRankSettingTableHeader {
    export const greaterThanEqual: string = "Greater Than Equal";
    export const lessThan: string = "Less Than";
    export const rank: string = "Rank";
    export const actions: string = "Actions";
}

export const TARGET_PUBLISHER_IDS_PATH = 'target-publisher-ids';
export const EXCLUDE_PUBLISHER_IDS_PATH = 'exclude-publisher-ids';
export const TARGET_PUBLISHER_IDS = 'Target Publisher IDs'
export const EXCLUDE_PUBLISHER_IDS = 'Exclude Pubisher IDs'
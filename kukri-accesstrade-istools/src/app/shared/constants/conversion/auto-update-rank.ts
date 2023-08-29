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

    export const deactiveMessage = 'Do you want to deactivate this setting?';
    export const confirmButton = 'Yes';
    export const cancelButton = 'No';
    export const isActionConfirmationButtonLeft = false;
    export const xsW30 = 'text-center-xs buttons-xs w30-xs';
    export const createSuccessTitle = 'Create Success';
    export const createFailTitle = 'Create Fail';
    export const createFailMessage = 'Failed to create the conversion rank settings. Please try again.';
    export const createSuccessMessage = 'The conversion rank settings have been created success';
    export const updateSuccessTitle = 'Update Success';
    export const updateStatusSuccessMessage = 'The status have been updated success';
    export const updateFailTitle = 'Update Fail';
    export const updateStatusFailMessage = 'Failed to update the status. Please try again.';
    export const searchFailTitle = 'Search Fail';
    export const searchSettingHistoriesFailMessage = 'Failed to search rank setting histories. Please try again.';
    export const searchRankSettingFailMessage = 'Failed to search conversion rank setting . Please try again.';
    export const searchSettingDetailsFailMessage = 'Failed to search conversion rank setting Details. Please try again.';
    export const updateRankSettingFailMessage = 'Failed to update the conversion rank settings. Please try again.';
    export const removeRankSettingTitle = 'Are you sure?';
    export const removeRankSettingMessage = 'You will not be able to recover this!';
    export const confirmCancelTitle = 'Confirm Cancel';
    export const confirmCancelUpdateMessage = 'Are you sure you want to cancel updating conversion rank setting?';
    export const confirmCancelCreateMessage = 'Are you sure you want to cancel adding conversion rank setting?';
    export const confirmCalculateMessage = 'Would you like to calculate it?';
    export const confirmCalculateTitle = 'Calculate';
    export const requestCalculateTitle = 'Your request has been accepted!';
    export const requestCalculateMessage = 'It may take several minutes for the system to calculate and update the rank. Please kindly wait for a moment. Thank you.';
    export const okBtn = 'OK';
    export const cancelBtn = 'Cancel';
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
export const STRING_EMPTY = '';
export const isRangesOverlap = (currentRange, ranges) => {
    let isOverlap = false;
    ranges.forEach((range) => {
        if (currentRange.minimum < range.maximum && range.minimum < currentRange.maximum) {
            isOverlap = true;
        }
    });
    return isOverlap;
};
export const hasRankSettingError = (rankSetting: any) => {
    return rankSetting.get('lessThan').errors || rankSetting.get('greaterThanEqual').errors;
};

import { Item } from '../../models';

export const bonusLocalizationMessages = {
    registerFixedBonusConfirmMessageCsv: 'registerFixedBonusConfirmMessageCsv',
    invalidFileFormat: 'invalidFileFormat'
};

export const bonusUpdateMessages = {
    updateSuccessMessage: 'It may take several minutes for the system to register the fixed bonus. Please kindly wait for the email. Thank you.',
    updateFailMessage: 'Sorry!Your request failed',
    updateStaffEmailUrl: '/s/account-setting',
    registerSuccessMessage: 'It may take several minutes for the system to register the fixed bonus. Please kindly wait for the email. Thank you.'
}

export const bonusSettingStatus = {
    active: 'ACTIVE',
    deactive: 'DEACTIVE',
    activeText: 'Active',
    deactiveText: 'Deactive'
};

export const addBonusSettingTableHeader = {
    amountGreaterThanEqualTo: 'Amount Greater Than or Equal To',
    amountLessThan: 'Amount Less Than',
    publisherBonus: 'Publisher Bonus',
    atBonus: 'AT Bonus',
    merchantAgentBonus: 'Merchant Agent Bonus',
    publisherAgentBonus: 'Publisher Agent Bonus',
    actions: 'Actions'
};

export const bonusSettingFormControlName = {
    amountLevels: 'amountLevels',
    bonusSettingDetailsId: 'bonusSettingDetailsId',
    greaterThanEqual: 'greaterThanEqual',
    lessThan: 'lessThan',
    publisherBonus: 'publisherBonus',
    atBonus: 'atBonus',
    merchantAgentBonus: 'merchantAgentBonus',
    publisherAgentBonus: 'publisherAgentBonus'
};

export const paymentBy = {
    at: 'AT',
    merchant: 'MERCHANT',
    atText: 'AT',
    merchantText: 'Merchant'
};

export const calculateType = {
    fixed: 'FIXED',
    percentage: 'PERCENTAGE',
    fixedText: 'Fixed',
    percentageText: 'Percentage'
};

export const bonusOn = [
    new Item( 'Publisher Reward (Approved)' , 'PUBLISHER_REWARD_APPROVED'),
    new Item('Conversion Count (Approved)', 'CONVERSION_COUNT_APPROVED'),
    new Item('(GMV)Total transaction amount', 'TOTAL_TRANSACTION_AMOUNT'),
    new Item('Multiple conversion Publisher Reward (Approved)', 'MULTIPLE_CONVERSION_PUBLISHER_REWARD_APPROVED')
];

export const bonusDuration = {
    daily: 'DAILY',
    monthly: 'MONTHLY',
    dailyText: 'Daily',
    monthlyText: 'Monthly'
};

export module bonusPermissions {
    export const noPermission: string = "You do not have permission.";
}

export const numberRegex = '^-?[0-9]\\d*(\\.\\d{1,5})?$';

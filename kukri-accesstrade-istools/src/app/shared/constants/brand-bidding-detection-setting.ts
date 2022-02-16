export const hasCityChildren: boolean = false;

export const hasSearchCityButton: boolean = true;

export const cityElementId = "cityMultiSelectId";

export const cityPlaceHolder = "search city by English name";

export const detectionDevicePlaceHolder = "Select devices";

export const frequencyPlaceHolder = "Select frequency";

export const hasFrequencyChildren: boolean = false;

export const mobileDetectionDeviceTypes = [
    { 'name': 'iPhone', "value": 'IPHONE' , 'isSelected': false},
    { 'name': 'iPad Pro', 'value': 'IPAD_PRO' , 'isSelected': false},
    { 'name': 'Samsung Galaxy S20', 'value': 'SAMSUNG_GALAXY_S20' , 'isSelected': false},
    { 'name': 'Samsung Galaxy Tab S7', 'value': 'SAMSUNG_GALAXY_TAB_S7' , 'isSelected': false}
];

export const desktopDetectionDeviceTypes = [
    { 'name': 'Windows PC', 'value': 'WINDOWS_PC' , 'isSelected': false},
    { 'name': 'Macbook Pro', 'value': 'MACKBOOK_PRO' , 'isSelected': false}
];

export const detectionDeviceTypes = [
    {
        name: 'Mobile', value: 'Mobile', 'isSelected': false,
        childList: mobileDetectionDeviceTypes
    },
    {
        name: 'Desktop', value: 'Desktop', 'isSelected': false,
        childList: desktopDetectionDeviceTypes
    }
];

export const frequncies = [
    {
        name: 'Select frequency',
        value: 'NONE'
    },
    {
        name: 'Every hour (24 times a day )',
        value: 'EVERY_HOUR'
    },
    {
        name: 'Every 2 hours (12 times a day )',
        value: 'EVERY_TWO_HOUR'
    },
    {
        name: 'Every 3 hours (8 times a day )',
        value: 'EVERY_THREE_HOUR'
    },
    {
        name: 'Every 4 hours (6 times a day )',
        value: 'EVERY_FOUR_HOUR'
    },
    {
        name: 'Every 6 hours (4 times a day )',
        value: 'EVERY_SIX_HOUR'
    },
    {
        name: 'Every 8 hours (3 times a day )',
        value: 'EVERY_EIGHT_HOUR'
    },
    {
        name: 'Every 12 hours (2 times a day )',
        value: 'EVERY_TWELVE_HOUR'
    }
];
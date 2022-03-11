import { Item, CheckboxGroup } from '../models'

export const hasCityChildren: boolean = false;

export const hasSearchCityButton: boolean = true;

export const cityElementId = "cityMultiSelectId";

export const cityPlaceHolder = "search city by English name";

export const defaultDetectionDevicePlaceHolder : string = "Select devices";

export const mobileDetectionDevices : CheckboxGroup[] = [
    { name: 'iPhone', value: 'IPHONE' , 'isSelected': false, children: []},
    { name: 'iPad Pro', value: 'IPAD_PRO' , 'isSelected': false, children: []},
    { name: 'Samsung Galaxy S20', value: 'SAMSUNG_GALAXY_S20' , 'isSelected': false, children: []},
    { name: 'Samsung Galaxy Tab S7', value: 'SAMSUNG_GALAXY_TAB_S7' , 'isSelected': false, children: []}
];

export const desktopDetectionDevices : CheckboxGroup[] = [
    { name: 'Windows PC', value: 'WINDOWS_PC' , 'isSelected': false, children: []},
    { name: 'MacBook Pro', value: 'MACBOOK_PRO' , 'isSelected': false, children: []}
];

export const detectionDevices: CheckboxGroup[] = [
    {
        name: 'Mobile', value: 'Mobile', 'isSelected': false,
        children: mobileDetectionDevices
    },
    {
        name: 'Desktop', value: 'Desktop', 'isSelected': false,
        children: desktopDetectionDevices
    }
];

export const frequencies: Item[] = [
    {
        value: 'NONE',
        name: 'Select frequency'
    },
    {
        value: 'EVERY_HOUR',
        name: 'Every hour (24 times a day )'
    },
    {
        value: 'EVERY_TWO_HOUR',
        name: 'Every 2 hours (12 times a day )',
    },
    {
        value: 'EVERY_THREE_HOUR',
        name: 'Every 3 hours (8 times a day )'
    },
    {
        value: 'EVERY_FOUR_HOUR',
        name: 'Every 4 hours (6 times a day )'
    },
    {
        value: 'EVERY_SIX_HOUR',
        name: 'Every 6 hours (4 times a day )'
    },
    {
        value: 'EVERY_EIGHT_HOUR',
        name: 'Every 8 hours (3 times a day )'
    },
    {
        value: 'EVERY_TWELVE_HOUR',
        name: 'Every 12 hours (2 times a day )'
    }
    ,
    {
        value: 'EVERY_TWENTY_FOUR_HOUR',
        name: 'Every 24 hours (1 time a day )'
    }
];
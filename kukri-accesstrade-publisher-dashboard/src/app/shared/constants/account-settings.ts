import { Item, ItemGroup} from '../models';


/**
 *  SITE 
 */
export const siteTypes: ItemGroup[] = [
    {
        name: "PORTAL",
        value: 0,
        items: []
    },
    {
        name: "BLOG",
        value: 1,
        items: []
    },
    {
        name: "POINT",
        value: 2,
        items: []
    },
    {
        name: "SEARCH_ENGINE",
        value: 3,
        items: []
    },
    {
        name: "COMMUNITY",
        value: 4,
        items: []
    },
    {
        name: "SOCIAL_NETWORKING",
        value: 5,
        items: []
    },
    {
        name: "FORUM_SITE",
        value: 6,
        items: []
    },
    {
        name: "VOUCHER_SITE",
        value: 7,
        items: []
    }
];
export const hasSiteTypeChildren: boolean = false;
export module siteStatus {
    export const approved: string = 'APPROVED';
    export const reviewing: string = 'REVIEWING';
    export const rejected: string = 'REJECTED';
};
export module siteStatusIconClass {
    export const approved: string = "ion-checkmark btn-success";
    export const reviewing: string = "ion-ios-clock btn-primary";
    export const rejected: string = "ion-close btn-danger";
};


/**
 *  SUB ID 
 */
export const siteSubIdLimit: number = 8;


/**
 *  POSTBACK 
 */
export const enum postbackParameterTypeValue {
    fixed = 1,
    subIdData = 2,
    conversionData = 3
};
export const postbackParameterTypes: Item[] = [
    {
        name: "FIXED",
        value: postbackParameterTypeValue.fixed
    },
    {
        name: "CONVERSION_PARAMETER",
        value: postbackParameterTypeValue.subIdData
    },
    {
        name: "CONVERSION_DATA",
        value: postbackParameterTypeValue.conversionData
    }
];


/**
 *  BANK ACCOUNT 
 */
export const bankAccountTypes: ItemGroup[] = [
    {
        name: "CURRENT",
        value: 1,
        items: []
    },
    {
        name: "SAVINGS",
        value: 2,
        items: []
    },
];
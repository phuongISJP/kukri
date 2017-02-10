import { Item } from '../models/item.model';
import { ItemGroup } from '../models/item.model';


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
export const siteStatus = {
    "APPROVED": {
        "iconClass": "ion-checkmark btn-success"
    },
    "REVIEWING": {
        "iconClass": "ion-ios-clock btn-primary"
    },
    "REJECTED": {
        "iconClass": "ion-close btn-danger"
    }
};


/**
 *  SUB ID 
 */
export const siteSubIdLimit: number = 8;


/**
 *  POSTBACK 
 */
export const postbackParameterTypeFixed: number = 1;
export const postbackParameterTypeSubIdData: number = 2;
export const postbackParameterTypeConversionData: number = 3;
export const postbackParameterTypes: Item[] = [
    {
        name: "FIXED",
        value: postbackParameterTypeFixed
    },
    {
        name: "CONVERSION_PARAMETER",
        value: postbackParameterTypeSubIdData
    },
    {
        name: "CONVERSION_DATA",
        value: postbackParameterTypeConversionData
    }
];
export const hasPostbackParameterTypeChildren: boolean = false;
export const hasPostbackConversionDataTypeChildren: boolean = false;
export const hasPostbackSubIdDataChildren: boolean = false;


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
export const hasBankAccountTypeChildren: boolean = false;
export const hasBankChildren: boolean = false;
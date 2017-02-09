import { Item } from '../models/item.model';
import { ItemGroup } from '../models/item.model';

export const websiteTypes: ItemGroup[] = [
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

export const hasWebsiteTypeChildren: boolean = false;

export const websiteStatus = {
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

export const websiteSubIdLimit: number = 8;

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
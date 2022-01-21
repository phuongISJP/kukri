import { Item, ItemGroup} from '../models';


/**
 *  SITE 
 */
export const siteTypes: ItemGroup[] = [
    {
        name: "EMPTY",
        value: 0,
        items: []
    },
    {
        name: "BLOG",
        value: 1,
        items: []
    },
    {
        name: "SOCIAL_NETWORK",
        value: 5,
        items: []
    },
    {
        name: "COUPON",
        value: 7,
        items: []
    },
    {
        name: "CASHBACK",
        value: 9,
        items: []
    },
    {
        name: "REWARD_POINT",
        value: 2,
        items: []
    },
    {
        name: "FORUM",
        value: 6,
        items: []
    },
    {
        name: "COMMUNITY",
        value: 4,
        items: []
    },
    {
        name: "PORTAL",
        value: 8,
        items: []
    },
    {
        name: "SEARCH_ENGINE",
        value: 3,
        items: []
    },
    {
        name: "AFFILIATE_NETWORK",
        value: 10,
        items: []
    },
    {
        name: "OTHER_ADVERTISING_NETWORK",
        value: 11,
        items: []
    },
    {
        name: "INFLUENCER",
        value: 12,
        items: []
    },
    {
        name: "MEDIA_BUYER",
        value: 13,
        items: []
    },
    {
        name: "COMPARISON",
        value: 14,
        items: []
    },
    {
        name: "MEDIA",
        value: 15,
        items: []
    },
    {
        name: "SHOPEE_AMBASSADORS",
        value: 16,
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
export module postbackParameterTypeName {
    export const fixed: string  = "FIXED";
    export const conversionData: string  = "CONVERSION_DATA";
    export const utm: string = "SUB_ID_UTM";
    export const target: string = "SUB_ID_TARGET";
    export const opt: string = "SUB_ID_OPT";
    export const custom: string = "SUB_ID_CUSTOME";
}

export const enum postbackParameterTypeValue {
    fixed = 1,
    subIdData = 2,
    conversionData = 3
};

export const postbackParameterTypes: Item[] = [
    {
        name: postbackParameterTypeName.fixed,
        value: postbackParameterTypeValue.fixed
    },
    {
        name: postbackParameterTypeName.conversionData,
        value: postbackParameterTypeValue.conversionData
    },
    {
        name: postbackParameterTypeName.utm,
        value: postbackParameterTypeValue.subIdData
    },
    {
        name: postbackParameterTypeName.target,
        value: postbackParameterTypeValue.subIdData
    },
    {
        name: postbackParameterTypeName.opt,
        value: postbackParameterTypeValue.subIdData
    },
    {
        name: postbackParameterTypeName.custom,
        value: postbackParameterTypeValue.subIdData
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

/**
 * PUBLISHER ACCOUNT TYPE
 */
export enum accountTypes {
    INDIVIDUAL,
    LOCAL_COMPANY,
    OVERSEAS_COMPANY,
    OVERSEAS_COMPANY_COD,
    COMPANY_VAT,
    OVERSEAS_INDIVIDUAL
}

export module CertificateApprovalStatus {
    export const approved: string = 'APPROVED';
    export const checking: string = 'CHECKING';
    export const rejected: string = 'REJECTED';
};

export module CertificateApprovalStatusIconClass {
    export const approved: string ='btn-success ion-checkmark';
    export const checking: string = 'btn-primary ion-ios-clock';
    export const rejected: string = 'btn-danger ion-close';
};

export const genderTypes: ItemGroup[] = [
  {
      name: "UNKNOWN",
      value: 0,
      items: []
  },
  {
      name: "MALE",
      value: 1,
      items: []
  },
  {
      name: "FEMALE",
          value: 2,
          items: []
  },
];

export const traffics: ItemGroup[] = [
    {
        name: "EMPTY",
        value: 0,
        items: []
    },
    {
        name: "ORGANIC_SEARCH",
        value: 1,
        items: []
    },
    {
        name: "PAID_SEARCH",
        value: 2,
        items: []
    },
    {
        name: "OTHER_ORGANIC_TRAFFIC",
        value: 3,
        items: []
    },
    {
        name: "OTHER_PAID_TRAFFIC",
        value: 4,
        items: []
    },
    {
        name: "FACEBOOK_PAGE",
        value: 5,
        items: []
    },
    {
        name: "FACEBOOK_ADS",
        value: 6,
        items: []
    },
    {
        name: "YOUTUBE_CHANNEL",
        value: 7,
        items: []
    },
    {
        name: "TWITTER",
        value: 8,
        items: []
    },
    {
        name: "INSTAGRAM",
        value: 9,
        items: []
    },
    {
        name: "OTHER_SOCIAL_NETWORK",
        value: 10,
        items: []
    },
    {
        name: "EMAIL_MARKETING",
        value: 11,
        items: []
    },
    {
        name: "AFFILIATE_NETWORK",
        value: 12,
        items: []
    },
    {
        name: "OTHER_ADVERTISING_NETWORK",
        value: 13,
        items: []
    }
];
export const hasTrafficChildren: boolean = false;

export const leadGenerations: ItemGroup[] = [
    {
        name: "EMPTY",
        value: 0,
        items: []
    },
    {
        name: "PRODUCT_AND_SERVICE_REVIEW",
        value: 1,
        items: []
    },
    {
        name: "COUPON",
        value: 2,
        items: []
    },
    {
        name: "OTHER_DISCOUNT_INFORMATION",
        value: 3,
        items: []
    },
    {
        name: "CASHBACK",
        value: 4,
        items: []
    },
    {
        name: "REWARD_POINT",
        value: 5,
        items: []
    },
    {
        name: "PRICE_COMPARISON",
        value: 6,
        items: []
    },
    {
        name: "PROMOTION_BANNER",
        value: 7,
        items: []
    },
    {
        name: "AFFILIATE_NETWORK",
        value: 8,
        items: []
    },
    {
        name: "OTHER_ADVERTISING_NETWORK",
        value: 9,
        items: []
    }
];
export const hasLeadGenerationChildren: boolean = false;

export module onboardingStatus {
    export const joinUs: string = 'JOIN_US';
    export const exploreWithUs: string = 'EXPLORE_WITH_US';
    export const getAffiliateLink: string = 'GET_AFFILIATE_LINK';
    export const affiliateLinkRetrieved : string = 'AFFILIATE_LINK_RETRIEVED';
    export const taskCompleted: string = 'TASK_COMPLETED';
};

export const customSubIdMessage: string = 'All Custom Sub IDs will be sent to you by postback automatically with the same name and value. There is no additional postback setting which is necessary for Custom Sub IDs.'

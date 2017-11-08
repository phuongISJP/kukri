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
export module postbackParameterTypeName {
    export const fixed: string  = "FIXED";
    export const conversionData: string  = "CONVERSION_DATA";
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

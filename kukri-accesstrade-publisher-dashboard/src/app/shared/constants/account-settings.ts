import { Item, ItemGroup} from '../models';


/**
 *  SITE 
 */
export const siteTypes: ItemGroup[] = [
    {
        name: "(empty)",
        value: -1,
        items: []
    },
    {
        name: "Blog",
        value: 1,
        items: []
    },
    {
        name: "Social network",
        value: 5,
        items: []
    },
    {
        name: "Coupon",
        value: 7,
        items: []
    },
    {
        name: "Cashback",
        value: 8,
        items: []
    },
    {
        name: "Reward point",
        value: 2,
        items: []
    },
    {
        name: "Forum",
        value: 6,
        items: []
    },
    {
        name: "Community",
        value: 4,
        items: []
    },
    {
        name: "Portal",
        value: 0,
        items: []
    },
    {
        name: "Search engine",
        value: 3,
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

export const traffics: ItemGroup[] = [
    {
        name: "(empty)",
        value: -1,
        items: []
    },
    {
        name: "Organic search",
        value: 0,
        items: []
    },
    {
        name: "Paid search",
        value: 1,
        items: []
    },
    {
        name: "Other organic traffic",
        value: 2,
        items: []
    },
    {
        name: "Other paid traffic",
        value: 3,
        items: []
    },
    {
        name: "Facebook page",
        value: 4,
        items: []
    },
    {
        name: "Facebook Ads",
        value: 5,
        items: []
    },
    {
        name: "YouTube channel",
        value: 6,
        items: []
    },
    {
        name: "Twitter",
        value: 7,
        items: []
    },
    {
        name: "Instagram",
        value: 8,
        items: []
    },
    {
        name: "Other social network",
        value: 9,
        items: []
    },
    {
        name: "Email marketing",
        value: 10,
        items: []
    }
];
export const hasTrafficChildren: boolean = false;

export const leadGenerations: ItemGroup[] = [
    {
        name: "(empty)",
        value: -1,
        items: []
    },
    {
        name: "Product & service review",
        value: 0,
        items: []
    },
    {
        name: "Coupon",
        value: 1,
        items: []
    },
    {
        name: "Other discount information",
        value: 2,
        items: []
    },
    {
        name: "Cashback",
        value: 3,
        items: []
    }
    ,
    {
        name: "Reward point",
        value: 4,
        items: []
    }
    ,
    {
        name: "Price comparison",
        value: 5,
        items: []
    }
    ,
    {
        name: "Promotion banner",
        value: 6,
        items: []
    }
];
export const hasLeadGenerationChildren: boolean = false;
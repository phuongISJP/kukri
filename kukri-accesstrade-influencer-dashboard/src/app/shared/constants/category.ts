export enum CategoryTypeValue {
    ecommerce = 'e-commerce',
    financial = 'financial',
    others = 'others',

    ECOMMERCE = 'E-Commerce',
    FINANCIAL = 'Financial',
    OTHERS = 'Others'
}

export module mainCategoryType {
    export const ECOMMERCE: string = 'E-Commerce';
    export const FINANCIAL: string = 'Financial';
    export const OTHERS: string = 'Others';
};

export const MAIN_CATEGORY_TYPE = { "ECOMMERCE": "E-Commerce", "FINANCIAL": "Financial", "OTHERS": "Others"};

export const CATEGORY_NAME_MAP = { "e-commerce": "ECOMMERCE", "financial": "FINANCIAL", "others": "OTHERS" };

export const CATEGORY_CREATIVE_SIZE = 1;

export const MAIN_CATEGORY_TYPES = [ "E-Commerce", "Financial", "Others" ];
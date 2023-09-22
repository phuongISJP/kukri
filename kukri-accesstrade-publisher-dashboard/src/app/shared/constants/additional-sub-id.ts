import { AdditionalSubId } from '../models/campaigns/creatives/additional-sub-id.model';
export module ADDITIONAL_SUB_ID {

    export const UTMS = [
        new AdditionalSubId( 'utm_source', "UTM Sub ID 1", 'newsletter1 / myblog2 / facebookpage3' ),
        new AdditionalSubId( 'utm_medium', "UTM Sub ID 2", 'email / website / social' ),
        new AdditionalSubId( 'utm_content', "UTM Sub ID 3", 'BuyNow / ShopNow / TopBanner' ),
        new AdditionalSubId( 'utm_campaign', "UTM Sub ID 4", '11-11 / black-friday / new-customer-10-percent-off' ),
        new AdditionalSubId( 'utm_term', "UTM Sub ID 5", 'credit_card_free_annual_fee / shoes_coupon / best_headphone' )
    ];

    export const TARGETS = [
        new AdditionalSubId( 'target_age', "Target Sub ID 1", '30-40 / 50+' ),
        new AdditionalSubId( 'target_gender', "Target Sub ID 2", 'male / female' ),
        new AdditionalSubId( 'target_interest', "Target Sub ID 3", 'movie / organic-food' ),
        new AdditionalSubId( 'target_marital_status', "Target Sub ID 4", 'single / married' ),
        new AdditionalSubId( 'target_parental_status', "Target Sub ID 5", 'parent / not-a-parent' ),
        new AdditionalSubId( 'target_education', "Target Sub ID 6", 'university / highschool' ),
        new AdditionalSubId( 'target_employment', "Target Sub ID 7", 'fulltime / parttime' ),
        new AdditionalSubId( 'target_life_event', "Target Sub ID 8", 'birthday / wedding' ),
        new AdditionalSubId( 'target_homeownership', "Target Sub ID 9", 'homeowner / rental' ),
        new AdditionalSubId( 'target_income', "Target Sub ID 10", '3000-4000 / 5000+' )
    ];

    export const OPTS = [
        new AdditionalSubId( 'opt_1', ' Opt Sub ID 1', '' ),
    ];

    export const INPUT_MAX_LENGTH = 64;
    export const DEFAULT_VALUE = '';
    export const UTM_SUB_ID_LABEL = 'UTM Sub ID';
    export const TARGET_SUB_ID_LABEL = 'Target Sub ID';
    export const OPT_SUB_ID_LABEL = 'Opt Sub ID';
    export const CUSTOM_SUB_ID_LABEL = 'Custom Sub ID';
    export const CUSTOM_SUB_ID_REGEX = /^[a-zA-Z0-9\_\+\-\{\}\[\]\(\)\$]*$/;
    export const MAX_LENGTH_ERROR_MESSAGE = 'Length should be less than 64 chars';
    export const CHARACTER_ERROR_MESSAGE = 'Only A~Z, a~z, 0~9, +, -, _,{},[],(),$ are allowed';
    export const LANDING_URL = 'Landing URL';
    export const CREATIVE_NAME = 'Creative Name';
    export const ORIGINAL_CREATIVE = "Original Creative";
    export const IMG_URL = 'Image URL';
    export const REQUIRED_ERROR_MESSAGE = 'Required';
    export const URL_NOT_CORRECT_ERROR_MESSAGE = 'URL is not correct';
    export const URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE = 'URL is not in accepted URL formats';
    export const PARAMETER_ALREADY_EXISTS_ERROR_MESSAGE = 'Parameter already exists';
}

export module TAB_VALUE{
    export const UTM_TAB = 0;
    export const TARGET_TAB = 1;
    export const OTP_TAB = 2;
    export const CUSTOM_Tab= 3;
}

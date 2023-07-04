import { AdditionalSubId } from '../models/campaigns/creatives/additional-sub-id.model';
export module ADDITIONAL_SUB_ID {

    export const UTMS = [
        new AdditionalSubId("UTM Sub ID 1", 'utm_source', 'newsletter1 / myblog2 / facebookpage3'),
        new AdditionalSubId("UTM Sub ID 2", 'utm_medium', 'email / website / social'),
        new AdditionalSubId("UTM Sub ID 3", 'utm_content', 'BuyNow / ShopNow / TopBanner'),
        new AdditionalSubId("UTM Sub ID 4", 'utm_campaign', '11-11 / black-friday / new-customer-10-percent-off'),
        new AdditionalSubId("UTM Sub ID 5", 'utm_term', 'credit_card_free_annual_fee / shoes_coupon / best_headphone')
    ];

    export const TARGETS = [
        new AdditionalSubId("Target Sub ID 1", 'target_age', '30-40 / 50+'),
        new AdditionalSubId("Target Sub ID 2", 'target_gender', 'male / female'),
        new AdditionalSubId("Target Sub ID 3", 'target_interest', 'movie / organic-food'),
        new AdditionalSubId("Target Sub ID 4", 'target_marital_status', 'single / married'),
        new AdditionalSubId("Target Sub ID 5", 'target_parental_status', 'parent / not-a-parent'),
        new AdditionalSubId("Target Sub ID 6", 'target_education', 'university / highschool'),
        new AdditionalSubId("Target Sub ID 7", 'target_employment', 'fulltime / parttime'),
        new AdditionalSubId("Target Sub ID 8", 'target_life_event', 'birthday / wedding'),
        new AdditionalSubId("Target Sub ID 9", 'target_homeownership', 'homeowner / rental'),
        new AdditionalSubId("Target Sub ID 10", 'target_income', '3000-4000 / 5000+')
    ];

    export const OPTS = [
        new AdditionalSubId(' Opt Sub ID 1', 'opt_1', ''),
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

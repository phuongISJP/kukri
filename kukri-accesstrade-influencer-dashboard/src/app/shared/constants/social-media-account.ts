import { TotalFollowerLevel } from "../models/social-media-account";

export const totalFollowerLevels = [
    new TotalFollowerLevel('LEVEL1','0 ~ 999', true),
    new TotalFollowerLevel('LEVEL2','1000 ~ 9999'),
    new TotalFollowerLevel('LEVEL3','More than 10,000')
] 

export module SocialMediaAccountProgresses {
    export const ADD_ACCOUNT_TITLE: string = 'Add Account';
    export const EDIT_ACCOUNT_TITLE: string = 'Edit Account';
    export const ADD_ACCOUNT_PAGE_NAME: string = 'add'
    export const EDIT_ACCOUNT_PAGE_NAME: string = 'edit';
    export const ADD_ACCOUNT_SUBMIT_BUTTON_NAME: string = 'Add'
    export const EDIT_ACCOUNT_SUBMIT_BUTTON_NAME: string = 'Update';
};
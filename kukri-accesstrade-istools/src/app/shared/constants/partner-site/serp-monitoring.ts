import {Item} from '../../models';

export const FREQUENCIES: Item[] = [
    new Item('Every 1 week', 'EVERY_ONE_WEEK'),
    new Item('Every 2 weeks', 'EVERY_TWO_WEEKS'),
    new Item('Every month', 'EVERY_MONTH'),
];

export const SAVE_SETTING_SUCCESS_MSG = 'Setting saved successfully';
export const DELETE_KEYWORD_LIST_CONFIRM_MSG = `Are you sure you'd like to delete the keyword list?`;
export const DELETE_STR = 'Delete';
export const YES_STR = 'Yes';
export const NO_STR = 'No';
export const ENABLE_STR = 'ENABLE';
export const DISABLE_STR = 'DISABLE';

export const LIST_NAME_IS_REQUIRED = 'List name is required';
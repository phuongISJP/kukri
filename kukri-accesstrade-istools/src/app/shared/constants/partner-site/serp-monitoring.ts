import {Item} from '../../models';

export const FREQUENCIES: Item[] = [
    new Item('Every 1 week', 'EVERY_ONE_WEEK'),
    new Item('Every 2 weeks', 'EVERY_TWO_WEEKS'),
    new Item('Every month', 'EVERY_MONTH'),
];

export const SAVE_SETTING_SUCCESS_MSG = 'Setting saved successfully';
export const SAVE_SETTING_FAILED_MSG = 'Failed to save setting';
export const SAVE_KEYWORD_LIST_FAILED_MSG = 'Failed to save keyword list';
export const DISABLED_SETTING_MSG = `Google keyword analytics is disabled for this country`;
export const DELETE_KEYWORD_LIST_CONFIRM_MSG = `Are you sure you'd like to delete the keyword list?`;
export const FAIL_TO_DELETE_KEYWORD_LIST_MSG = `Failed to delete keyword list`;
export const DELETE_STR = 'Delete';
export const YES_STR = 'Yes';
export const NO_STR = 'No';
export const ENABLE_STR = 'ENABLE';
export const DISABLE_STR = 'DISABLE';

export const LIST_NAME_IS_REQUIRED = 'List name is required';
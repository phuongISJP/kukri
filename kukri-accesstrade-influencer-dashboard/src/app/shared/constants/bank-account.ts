import { Item} from '../models';

/**
 *  BANK ACCOUNT 
 */
export const bankAccountTypes: Item<number>[] = [
    {
        name: "CURRENT",
        value: 1,
    },
    {
        name: "SAVINGS",
        value: 2,
    },
];

/**
 *  SITE STATUS 
 */
export module siteStatus {
    export const approved: string = 'APPROVED';
    export const reviewing: string = 'REVIEWING';
    export const rejected: string = 'REJECTED';
};
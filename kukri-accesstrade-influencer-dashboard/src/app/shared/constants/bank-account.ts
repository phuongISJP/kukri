import { Item} from '../models';

/**
 *  BANK ACCOUNT 
 */
export const bankAccountTypes: Item<number>[] = [
    new Item("CURRENT", 1),
    new Item("SAVINGS", 2)
];

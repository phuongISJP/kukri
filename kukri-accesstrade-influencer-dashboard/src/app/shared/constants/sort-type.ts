import { Item} from '../models';
export module sortTypes {
    export const DESC: Item<string> = new Item('DESC', 'highest first');
    export const ASC: Item<string> = new Item('ASC', 'lowest first');
};
import { Item} from '../models';
export module sortTypes {
    export const DESC: Item<string> = { name:'DESC', value:'highest first' };
    export const ASC: Item<string> = { name:'ASC', value:'lowest first' };
};
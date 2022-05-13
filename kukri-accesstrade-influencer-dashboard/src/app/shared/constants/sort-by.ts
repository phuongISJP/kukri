import { Item} from '../models';
export module sortBys {
    export const DEFAULT: Item<String> = new Item('DEFAULT', 'Recommended');
    export const PRICE: Item<String> = new Item('PRICE', 'Price');
    export const REWARD: Item<String> = new Item('REWARD', 'Reward drop down');
};
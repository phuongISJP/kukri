import { Item} from '../models';
export module sortBys {
    export const DEFAULT: Item<String> = { name:'DEFAULT', value:'Recommended' };
    export const PRICE: Item<String> = { name:'PRICE', value:'Price' };
    export const REWARD: Item<String> = { name:'REWARD', value:'Reward drop down' };
};
import { combineReducers } from '@ngrx/store';
import { accountReducer } from './reducers/account.reducer';

export const appReducer = combineReducers({
    account: accountReducer
});

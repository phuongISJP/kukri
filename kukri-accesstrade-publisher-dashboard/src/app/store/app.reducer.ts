import { combineReducers } from '@ngrx/store';
import { accountReducer } from './reducers/account.reducer';
import { propertiesReducer } from './reducers/properties.reducer';

export const appReducer = combineReducers({
    account: accountReducer,
    properties: propertiesReducer
});

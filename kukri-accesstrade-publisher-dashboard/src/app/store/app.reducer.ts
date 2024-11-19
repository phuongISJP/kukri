import { combineReducers } from '@ngrx/store';
import { campaignsReducer } from './reducers/campaigns.reducer';

export const appReducer = combineReducers({
    campaigns: campaignsReducer
});

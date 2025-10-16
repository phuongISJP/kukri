import { combineReducers } from '@ngrx/store';
import { accountReducer } from './reducers/account.reducer';
import { countryReducer } from './reducers/country.reducer';
import { devicesReducer } from './reducers/devices.reducer';
import { propertiesReducer } from './reducers/properties.reducer';
import { reportReducer } from './reducers/report.reducer';
import { campaignsReducer } from './reducers/campaigns.reducer';
import { filterPreferencesReducer } from './reducers/filter-preferences.reducer';

export const appReducer = combineReducers({
    devices: devicesReducer,
    account: accountReducer,
    country: countryReducer,
    properties: propertiesReducer,
    report: reportReducer,
    campaigns: campaignsReducer,
    filterPreferences: filterPreferencesReducer,
});

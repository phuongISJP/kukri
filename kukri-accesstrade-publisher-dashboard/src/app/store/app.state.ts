import { AccountState } from './states/account.state';
import { PropertiesState } from './states/properties.state';
import { CountryState } from './states/country.state';
import { DeviceState } from './states/devices.state';
import { ReportState } from './states/report.state';
import { CampaignsState } from './states/campaigns.state';
import { FilterPreferencesState } from './states/filter-preferences.state';

export interface AppState {
    devices: DeviceState;
    account: AccountState;
    properties: PropertiesState;
    country: CountryState;
    report: ReportState;
    campaigns: CampaignsState;
    filterPreferences: FilterPreferencesState;
}

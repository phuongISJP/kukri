import { AccountState } from './states/account.state';
import { PropertiesState } from './states/properties.state';
import { CountryState } from './states/country.state';
import { DeviceState } from './states/devices.state';

export interface AppState {
    devices: DeviceState;
    account: AccountState;
    properties: PropertiesState;
    country: CountryState;
}

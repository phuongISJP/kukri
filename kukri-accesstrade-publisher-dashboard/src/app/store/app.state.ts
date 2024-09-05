import { AccountState } from './states/account.state';
import { PropertiesState } from './states/properties.state';

export interface AppState {
    account: AccountState;
    properties: PropertiesState;
}

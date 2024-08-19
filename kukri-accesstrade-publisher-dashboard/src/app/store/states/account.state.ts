import { AccountChecking } from '../../shared';

export const accountFeatureKey = 'account';

export interface AccountState {
  accountSettingChecking: AccountChecking;
  accountDetails: any;
  error: null;
}

export const initialState: AccountState = {
  accountSettingChecking: {
    isBankAccountValid: true,
    isPropertiesValid: true,
  },
  accountDetails: {},
  error: null,
};

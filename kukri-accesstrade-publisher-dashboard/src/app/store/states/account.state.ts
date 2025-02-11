import { AccountChecking } from '../../shared';

export const accountFeatureKey = 'account';

export interface AccountState {
  isLoading: boolean;
  accountSettingChecking: AccountChecking;
  accountDetails: any;
  currency: string;
  isIndividualAccount: boolean;
  checkingAccountError: boolean;
  getAccountError: boolean;
}

export const initialState: AccountState = {
  isLoading: false,
  accountSettingChecking: {
    isBankAccountValid: true,
    isPropertiesValid: true,
  },
  accountDetails: {},
  currency: null,
  isIndividualAccount: true,
  checkingAccountError: false,
  getAccountError: false,
};

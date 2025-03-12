import { AccountChecking } from '../../shared';

export const accountFeatureKey = 'account';

export interface AccountState {
  isLoading: boolean;
  accountSettingChecking: AccountChecking;
  accountDetails: any;
  currency: string;
  isIndividualAccount: boolean;
  publisherCurrency: string;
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
  publisherCurrency: '',
  checkingAccountError: false,
  getAccountError: false,
};

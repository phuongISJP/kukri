import { AccountChecking } from '../../shared';

export const accountFeatureKey = 'account';

export interface AccountState {
  isLoading: boolean;
  accountSettingChecking: AccountChecking;
  accountDetails: any;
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
  isIndividualAccount: true,
  publisherCurrency: '',
  checkingAccountError: false,
  getAccountError: false,
};

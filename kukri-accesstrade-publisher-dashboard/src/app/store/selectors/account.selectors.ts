import { createFeatureSelector, createSelector } from '@ngrx/store';
import { accountFeatureKey, AccountState } from '../states/account.state';

export const selectAccountState = createFeatureSelector<AccountState>(accountFeatureKey);

export const selectAccountSettingChecking = createSelector(
    selectAccountState,
    (state: AccountState) => state.accountSettingChecking
);

export const selectAccountSettingCheckingError = createSelector(
    selectAccountState,
    (state: AccountState) => state.checkingAccountError
);

export const selectAccountDetails = createSelector(
    selectAccountState,
    ({ accountDetails, isIndividualAccount }: AccountState) => ({
        accountDetails,
        isIndividualAccount
    })
);

export const selectAccountError = createSelector(
    selectAccountState,
    (state: AccountState) => state.getAccountError
);

export const selectGetAccountLoading = createSelector(
    selectAccountState,
    (state: AccountState) => state.isLoading
);

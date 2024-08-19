import { createFeatureSelector, createSelector } from '@ngrx/store';
import { accountFeatureKey, AccountState } from '../states/account.state';

export const selectAccountState = createFeatureSelector<AccountState>(accountFeatureKey);

export const selectAccountSettingChecking = createSelector(
    selectAccountState,
    (state: AccountState) => state.accountSettingChecking
);

export const selectAccountDetails = createSelector(
    selectAccountState,
    (state: AccountState) => state.accountDetails
);

export const selectAccountError = createSelector(
    selectAccountState,
    (state: AccountState) => state.error
);

import { createReducer, on } from '@ngrx/store';
import {
    accountDetailsFailure,
    accountDetailsSuccess,
    accountSettingsCheckingFailure,
    accountSettingsCheckingSuccess,
    loadAccountDetails, loadCurrencyFailure, loadCurrencySuccess,
    updatePasswordSuccess
} from '../actions/account.actions';
import { AccountState, initialState } from '../states/account.state';
import { accountTypeNames } from '../../shared';


const _accountReducer = createReducer(
    initialState,
    on( accountSettingsCheckingSuccess, ( state, accountSettingChecking ) => ({
        ...state,
        accountSettingChecking,
        isLoading: false,
    }) ),
    on( accountSettingsCheckingFailure, ( state ) => ({
        ...state,
        checkingAccountError: true,
        isLoading: false
    }) ),
    on( loadAccountDetails, ( state ) => ({
        ...state,
        isLoading: true,
        getAccountError: false
    }) ),
    on( accountDetailsSuccess, ( state, accountDetails ) => {
        const isIndividualAccount = checkIsIndividualAccount(accountDetails);
        return {
            ...state,
            accountDetails,
            isIndividualAccount,
            isLoading: false
        };
    } ),
    on( accountDetailsFailure, ( state ) => ({
        ...state,
        getAccountError: true,
        isLoading: false
    }) ),

    /* Load Currency */
    on( loadCurrencySuccess, ( state, {currency} ) => ({
        ...state,
        currency,
        isLoading: false,
    }) ),
    on( loadCurrencyFailure, ( state ) => ({
        ...state,
        isLoading: false,
    }) ),

    /* Update Password */
    on( updatePasswordSuccess, ( state ) => ({
        ...state,
        accountDetails: {
            ...state.accountDetails,
            updatedPasswordOn: new Date().toISOString()
        },
    })),
);

const checkIsIndividualAccount = (accountDetails: any): boolean => {
    const individualTypes = [
        accountTypeNames.individual,
        accountTypeNames.overseasIndividual,
        accountTypeNames.influencer
    ];
    return individualTypes.includes(accountDetails.accountType);
}

export function accountReducer( state: AccountState, action: any ) {
    return _accountReducer( state, action );
}

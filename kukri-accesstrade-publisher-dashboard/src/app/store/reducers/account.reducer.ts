import { createReducer, on } from '@ngrx/store';
import {
    accountDetailsFailure,
    accountDetailsSuccess,
    accountSettingsCheckingFailure,
    accountSettingsCheckingSuccess,
    loadAccountDetails,
    publisherCurrencySuccess,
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
        const isIndividualAccount = checkIsIndividualAccount( accountDetails );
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

    /* Update Password */
    on( updatePasswordSuccess, ( state ) => ({
        ...state,
        accountDetails: {
            ...state.accountDetails,
            updatedPasswordOn: new Date().toISOString()
        },
    }) ),

    /* Get Publisher Currency */
    on( publisherCurrencySuccess, ( state, { currency } ) => ({
        ...state,
        publisherCurrency: currency,
        isLoading: false
    }) ),
);

const checkIsIndividualAccount = ( accountDetails: any ): boolean => {
    const individualTypes = [
        accountTypeNames.individual,
        accountTypeNames.overseasIndividual,
        accountTypeNames.influencer
    ];
    return individualTypes.includes( accountDetails.accountType );
};

export function accountReducer( state: AccountState, action: any ) {
    return _accountReducer( state, action );
}

import { createReducer, on } from '@ngrx/store';
import {
    accountDetailsFailure,
    accountDetailsSuccess,
    accountSettingsCheckingFailure,
    accountSettingsCheckingSuccess
} from '../actions/account.actions';
import { AccountState, initialState } from '../states/account.state';


const _accountReducer = createReducer(
    initialState,
    on( accountSettingsCheckingSuccess, ( state, accountSettingChecking ) => ({
        ...state, accountSettingChecking
    }) ),
    on( accountSettingsCheckingFailure, ( state, { error } ) => ({
        ...state, error
    }) ),
    on( accountDetailsSuccess, ( state, accountDetails ) => ({
        ...state, accountDetails
    }) ),
    on( accountDetailsFailure, ( state, { error } ) => ({
        ...state, error
    }) )
);

export function accountReducer( state: AccountState, action: any ) {
    return _accountReducer( state, action );
}

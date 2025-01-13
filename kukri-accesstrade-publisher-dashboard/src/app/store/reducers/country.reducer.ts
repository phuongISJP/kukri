import { createReducer, on } from '@ngrx/store';
import { CountryState, initialState } from '../states/country.state';
import {
    checkIsLegacyPublisherIdentificationDataEnabled,
    checkIsLegacyPublisherIdentificationDataEnabledFailure,
    checkIsLegacyPublisherIdentificationDataEnabledSuccess
} from '../actions/country.actions';

const _countryReducer = createReducer(
    initialState,
    on( checkIsLegacyPublisherIdentificationDataEnabled,
        state => ({ ...state, isLoading: true }) ),
    on( checkIsLegacyPublisherIdentificationDataEnabledSuccess,
        ( state, { enabled } ) => ({
            ...state,
            isLoading: false,
            isLegacyPublisherIdentificationDataEnabled: enabled
        }) ),
    on( checkIsLegacyPublisherIdentificationDataEnabledFailure,
        ( state, { error } ) => ({ ...state, isLoading: false, error }) )
);

export function countryReducer( state: CountryState, action: any ) {
    return _countryReducer( state, action );
}

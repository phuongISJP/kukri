import { createFeatureSelector, createSelector } from '@ngrx/store';
import { countryFeatureKey, CountryState } from '../states/country.state';

export const selectCountryState = createFeatureSelector<CountryState>(countryFeatureKey);

export const selectIsLoading = createSelector(
    selectCountryState,
    (state: CountryState) => state.isLoading
);

export const selectIsLegacyPublisherIdentificationDataEnabled = createSelector(
    selectCountryState,
    (state: CountryState) => state.isLegacyPublisherIdentificationDataEnabled
);

export const selectError = createSelector(
    selectCountryState,
    (state: CountryState) => state.error
);


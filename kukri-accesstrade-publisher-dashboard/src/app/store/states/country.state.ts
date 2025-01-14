export const countryFeatureKey = 'country';

export interface CountryState {
    isLoading: boolean;
    isLegacyPublisherIdentificationDataEnabled: boolean;
    error: any;
}

export const initialState: CountryState = {
    isLoading: false,
    isLegacyPublisherIdentificationDataEnabled: false,
    error: null,
};

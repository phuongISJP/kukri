export interface EnvironmentConfig {
    isProduction: boolean;
    apiUrl: string;
    istoolsUrl: string;
    countryCode: string;
    isCountrySelectionEnabled: boolean;
    defaultSelectedCountryCode: string;
}

// Define environment configuration directly from process.env
// This ensures consistency across server and client, and uses Next.js's built-in env handling.
export const currentEnv: EnvironmentConfig = {
    isProduction: process.env.NODE_ENV === 'production',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://gurkha-staging.accesstrade.co.id',
    istoolsUrl: process.env.NEXT_PUBLIC_ISTOOLS_URL || 'http://st-istools-id.asean-accesstrade.net/istools-id',
    countryCode: process.env.COUNTRY_CODE || 'ID',
    isCountrySelectionEnabled: process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED === 'true',
    defaultSelectedCountryCode: process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE || 'ID',
};

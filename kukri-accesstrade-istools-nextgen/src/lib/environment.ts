export interface EnvironmentConfig {
    isProduction: boolean;
    apiUrl: string;
    istoolsUrl: string;
    countryCode: string;
    isCountrySelectionEnabled: boolean;
    defaultSelectedCountryCode: string;
    mockApiUrl?: string;
    mockDelay?: number;
    mockEndpoints?: string[];
    mockErrorRate?: number;
}


export const currentEnv: EnvironmentConfig = {
    isProduction: process.env.NEXT_PUBLIC_NODE_ENV === 'production',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://gurkha-staging.accesstrade.co.id',
    istoolsUrl: process.env.NEXT_PUBLIC_ISTOOLS_URL || 'http://st-istools-id.asean-accesstrade.net/istools-id',
    countryCode: process.env.NEXT_PUBLIC_COUNTRY_CODE || 'ID',
    isCountrySelectionEnabled: process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED === 'true',
    defaultSelectedCountryCode: process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE || 'ID',
    mockApiUrl: process.env.NEXT_PUBLIC_MOCK_API_URL,
    mockDelay: process.env.NEXT_PUBLIC_MOCK_DELAY ? parseInt(process.env.NEXT_PUBLIC_MOCK_DELAY, 10) : undefined,
    mockEndpoints: process.env.NEXT_PUBLIC_MOCK_ENDPOINTS ? process.env.NEXT_PUBLIC_MOCK_ENDPOINTS.split(',').map(e => e.trim()) : undefined,
    mockErrorRate: process.env.NEXT_PUBLIC_MOCK_ERROR_RATE ? parseFloat(process.env.NEXT_PUBLIC_MOCK_ERROR_RATE) : undefined,
};

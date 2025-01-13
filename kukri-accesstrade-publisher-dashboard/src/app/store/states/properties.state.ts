import { Site } from '../../shared';

export const propertiesFeatureKey = 'properties';

export interface PropertiesState {
    isLoading: boolean;
    properties: Site[];
    upsertPropertyId: number;
    propertyDeleteId: number;
    loadError: boolean;
    upsertError: boolean;
    deleteError: boolean;
}

export const initialState: PropertiesState = {
    isLoading: false,
    properties: [],
    upsertPropertyId: null,
    propertyDeleteId: null,
    loadError: false,
    upsertError: false,
    deleteError: false
};

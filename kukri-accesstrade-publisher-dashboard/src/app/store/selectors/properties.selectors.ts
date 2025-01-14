import { createFeatureSelector, createSelector } from '@ngrx/store';
import { propertiesFeatureKey, PropertiesState } from '../states/properties.state';

export const selectPropertiesState = createFeatureSelector<PropertiesState>( propertiesFeatureKey );

export const selectProperties = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.properties
);

export const selectPropertiesLoading = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.isLoading
);

export const selectPropertyUpsert = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.upsertPropertyId
);

export const selectUpsertError = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.upsertError
);

export const selectDeletedProperty = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.propertyDeleteId
);

export const selectDeleteError = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.deleteError
);

export const selectLoadError = createSelector(
    selectPropertiesState,
    ( state: PropertiesState ) => state.loadError
);



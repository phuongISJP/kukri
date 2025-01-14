import { createReducer, on } from '@ngrx/store';
import {
    deleteProperty,
    loadProperties,
    propertiesLoadFailed,
    propertiesLoadSuccess,
    propertyDeleteFailed,
    propertyDeleteSuccess,
    propertyUpsertFailed,
    propertyUpsertSuccess, resetUpsertError,
    resetUpsertPropertyId,
    upsertProperty
} from '../actions/properties.actions';
import { initialState, PropertiesState } from '../states/properties.state';

const _propertiesReducer = createReducer(
    initialState,

    /* Load properties */
    on( loadProperties, state => ({
        ...state,
        loadError: false,
        isLoading: true
    }) ),
    on( propertiesLoadSuccess, ( state, { properties } ) => ({
        ...state,
        properties,
        loadError: false,
        isLoading: false
    }) ),
    on( propertiesLoadFailed, ( state, { error } ) => ({
        ...state,
        isLoading: false,
        loadError: true
    }) ),

    /* Upsert property */
    on( upsertProperty, state => ({
        ...state,
        upsertError: false,
        isLoading: true
    }) ),
    on(propertyUpsertSuccess, (state, { id, property }) => {
        const propertyExists = state.properties.some(p => p.id === id);
        return {
            ...state,
            properties: propertyExists
                ? state.properties.map(p => p.id === id ? property : p)
                : [property, ...state.properties],
            upsertPropertyId: id,
            upsertError: false,
            isLoading: false
        };
    }),
    on( propertyUpsertFailed, ( state, { error } ) => ({
        ...state,
        upsertError: true,
        isLoading: false
    }) ),
    on( resetUpsertPropertyId, state => ({
        ...state,
        upsertPropertyId: null
    }) ),
    on( resetUpsertError, state => ({
        ...state,
        upsertError: false
    })),

    /* Delete property */
    on( deleteProperty, state => ({
        ...state,
        deleteError: false,
        isLoading: true
    }) ),
    on( propertyDeleteSuccess, ( state, { propertyId } ) => ({
        ...state,
        properties: state.properties.filter( property => {
            return property.id !== propertyId;
        } ),
        propertyDeleteId: propertyId,
        deleteError: false,
        isLoading: false,
    }) ),
    on( propertyDeleteFailed, ( state, { error } ) => ({
        ...state,
        isLoading: false,
        deleteError: true
    }) )
);

export function propertiesReducer( state: PropertiesState, action: any ) {
    return _propertiesReducer( state, action );
}

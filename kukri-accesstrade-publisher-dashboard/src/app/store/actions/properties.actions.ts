import { createAction, props } from '@ngrx/store';
import { Site } from '../../shared';

export interface UpsertProperty {
    id: number;
    property: Site;
}

export const loadProperties = createAction( '[Properties] Load Properties');
export const propertiesLoadSuccess = createAction( '[Properties] Properties Load Success', props<{ properties: Site[] }>() );
export const propertiesLoadFailed = createAction( '[Properties] Properties Load Failed', props<{ error: any }>() );

export const upsertProperty = createAction( '[Properties] Create Property', props<{ property: Site }>() );
export const propertyUpsertSuccess = createAction( '[Properties] Property Create Success', props<UpsertProperty>() );
export const propertyUpsertFailed = createAction( '[Properties] Property Create Failed', props<{ error: any }>() );
export const resetUpsertPropertyId = createAction('[Properties] Reset Created Property ID');
export const resetUpsertError = createAction('[Properties] Reset Upsert Property Error');

export const deleteProperty = createAction( '[Properties] Delete Property', props<{ propertyId: number }>() );
export const propertyDeleteSuccess = createAction( '[Properties] Property Delete Success', props<{ propertyId: number }>() );
export const propertyDeleteFailed = createAction( '[Properties] Property Delete Failed', props<{ error: any }>() );

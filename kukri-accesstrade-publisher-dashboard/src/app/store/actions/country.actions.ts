import { createAction, props } from '@ngrx/store';

export const checkIsLegacyPublisherIdentificationDataEnabled = createAction('[Country] Check Is Legacy Publisher Identification Data Enabled');
export const checkIsLegacyPublisherIdentificationDataEnabledSuccess = createAction('[Country] Check Is Legacy Publisher Identification Data Enabled Success', props<{enabled: boolean}>());
export const checkIsLegacyPublisherIdentificationDataEnabledFailure = createAction('[Country] Check Is Legacy Publisher Identification Data Enabled Failure', props<{ error: any }>());

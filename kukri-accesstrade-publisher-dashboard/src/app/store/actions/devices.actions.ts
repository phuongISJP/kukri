import { createAction, props } from '@ngrx/store';

export const detectDeviceType = createAction('[Devices] Detect Device Type');
export const setDeviceType = createAction('[Devices] Set Device Type', props<{ isMobile: boolean, isTablet: boolean, isDesktop: boolean }>());

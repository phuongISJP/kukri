import { createReducer, on } from '@ngrx/store';
import { setDeviceType } from '../actions/devices.actions';
import { initialState } from '../states/devices.state';

export const devicesReducer = createReducer(
    initialState,
    on( setDeviceType, ( state, { isMobile, isTablet, isDesktop } ) => ({
        ...state,
        isMobile,
        isTablet,
        isDesktop
    }) )
);

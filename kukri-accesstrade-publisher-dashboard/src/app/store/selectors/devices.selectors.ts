import { createFeatureSelector, createSelector } from '@ngrx/store';
import { devicesFeatureKey, DeviceState } from '../states/devices.state';

export const selectDevicesState = createFeatureSelector<DeviceState>( devicesFeatureKey );

export const selectDeviceType = createSelector(
    selectDevicesState,
    ( state: DeviceState ) => {
        return {
            isMobile: state.isMobile,
            isTablet: state.isTablet,
            isDesktop: state.isDesktop
        };
    }
);

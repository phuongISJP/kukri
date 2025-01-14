export const devicesFeatureKey = 'devices';

export interface DeviceState {
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
}

export const initialState: DeviceState = {
    isMobile: false,
    isTablet: false,
    isDesktop: true
};

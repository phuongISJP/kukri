import {
    AuthServiceConfig,
    FacebookLoginProvider,
    LoginOpt
} from "angularx-social-login";

const LOGIN_FACEBOOK_APP_ID = '167292227835411'; // Gin api key
//const LOGIN_FACEBOOK_APP_ID = '985006131899879';
let SCOPES = [
    'email',
    'public_profile'
];
const LOGIN_FB_OPTIONS: LoginOpt = {
    scope: SCOPES.join(','),
    return_scopes: true,
    enable_profile_selector: true
};
export const SOCIAL_AUTH_CONFIG = new AuthServiceConfig( [
    {
        id: FacebookLoginProvider.PROVIDER_ID,
        provider: new FacebookLoginProvider( LOGIN_FACEBOOK_APP_ID, LOGIN_FB_OPTIONS ),
    }
] );
export function provideConfig() {
    return SOCIAL_AUTH_CONFIG;
}

export module socialNetworkType {
    export const facebook: string = "FACEBOOK";
}
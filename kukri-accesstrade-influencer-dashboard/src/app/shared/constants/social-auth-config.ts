import {
    AuthServiceConfig,
    GoogleLoginProvider,
    LoginOpt
} from "angularx-social-login";
import { env } from '../../../environments/environment';

const LOGIN_GOOGLE_APP_ID = '533387712814-itm3r06r0ingvj0c6d4rpop60fpc0mv8.apps.googleusercontent.com';

export const SOCIAL_AUTH_CONFIG = new AuthServiceConfig( [
    {
        id: GoogleLoginProvider.PROVIDER_ID,
        provider: new GoogleLoginProvider( LOGIN_GOOGLE_APP_ID),
    }
] );
export function provideConfig() {
    return SOCIAL_AUTH_CONFIG;
}

export module socialNetworkType {
    export const google: string = "GOOGLE";
}

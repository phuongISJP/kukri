import {
    SocialAuthServiceConfig,
    GoogleLoginProvider,
} from "@abacritt/angularx-social-login";
import { env } from '../../../environments/environment';

const LOGIN_GOOGLE_APP_ID = env.loginGoogleClientId;

export const SOCIAL_AUTH_CONFIG = {
    autoLogin: false,
    providers: [
        {
            id: GoogleLoginProvider.PROVIDER_ID,
            provider: new GoogleLoginProvider( LOGIN_GOOGLE_APP_ID ),
        }
    ]
} as SocialAuthServiceConfig;

export function provideConfig() {
    return SOCIAL_AUTH_CONFIG;
}

export module socialNetworkType {
    export const google: string = "GOOGLE";
}

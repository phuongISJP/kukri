import { subtleCrypto } from './mozilla-web-api';

export module jwt {
    export const headerBase64: string = 'eyJhbGciOiJIUzI1NiJ9';
}

export module jwt.algorithm {
    export const hmac: string = 'HMAC';
}

export module jwt.algorithm.hash {
    export const sha256: string = subtleCrypto.digest.algorithm.sha256;
}
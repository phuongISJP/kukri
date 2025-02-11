export module subtleCrypto.importKeyForSign {
    export const format: "pkcs8" | "raw" | "spki" = 'raw';
    export const usages: KeyUsage[] = ['sign'];
}

export module subtleCrypto.digest.algorithm {
    export const sha256: string = 'SHA-256';
}

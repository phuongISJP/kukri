import { TestBed, inject, async } from '@angular/core/testing';
import { MockBackend } from '@angular/http/testing';
import { JwtService, StringService, MomentService, subtleCrypto } from '../../../../app';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Assert } from '../../../assert';
import { Observable, of } from 'rxjs';

export class MockHttp {
    get( path: string ): Observable<any> {
        return of( '' );
    }
}

describe( 'JwtService Test', () => {
    const algorithmName = 'HMAC';
    const hashName = subtleCrypto.digest.algorithm.sha256;
    const localTimestampKey = 'theMomentOfGettingApiTimestamp';

    let underTest: JwtService;
    let momentService: MomentService;
    let stringService: StringService;
    let http: MockHttp;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [JwtService, MomentService, StringService,
                { provide: HttpClient, useValue: new MockHttp() }]
        });
    });

    beforeEach( inject( [JwtService, MomentService, StringService, HttpClient], (
        jwtService: JwtService,
        momentServiceInjection: MomentService,
        stringServiceInjection: StringService,
        httpInjection: HttpClient ) => {
        momentService = momentServiceInjection;
        stringService = stringServiceInjection;
        http = httpInjection;
        underTest = jwtService;
    }) );

    afterEach(() => {
        localStorage.clear();
    });

    it( 'Method loadAuthInfo SHOULD get correct items from localStorage WHEN called', () => {
        // given
        let userUid = 'userUid';
        let secretKey = 'secretKey';
        localStorage.setItem( userUid, userUid );
        localStorage.setItem( secretKey, secretKey );

        // when
        underTest.loadAuthInfo();

        // then
        Assert.assertSame( userUid, underTest.userUid );
        Assert.assertSame( secretKey, underTest.secretKey );
    });

    it( 'Method generateCryptoKey SHOULD get correct key WHEN called', async(() => {
        // given
        let secretKey = 'secretKey';
        let uint8Array = new Uint8Array( [97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101] );
        spyOn( stringService, 'stringToUint8Array' ).and.returnValue( uint8Array );
        let cryptoKey;
        crypto.subtle.importKey(
            subtleCrypto.importKeyForSign.format,
            uint8Array,
            {
                name: 'HMAC',
                hash: {
                    name: subtleCrypto.digest.algorithm.sha256
                }
            },
            false,
            subtleCrypto.importKeyForSign.usages
        ).then(( key: CryptoKey ) => { cryptoKey = key; });

        // when
        let actualPromise = underTest.generateCryptoKey( secretKey );

        // then
        actualPromise.then(( actual: CryptoKey ) => {
            crypto.subtle.importKey(
                subtleCrypto.importKeyForSign.format,
                uint8Array,
                {
                    name: algorithmName,
                    hash: {
                        name: hashName
                    }
                },
                false,
                subtleCrypto.importKeyForSign.usages
            ).then(( expected: CryptoKey ) => {
                expect( actual ).not.toBeNull();
                expect( actual ).toEqual( expected );
            });
        });
    }) );

    it( 'Method isCachedTimestampValid SHOULD return true WHEN valid cached timestamp', () => {
        // given
        let expected = true;
        localStorage.setItem( localTimestampKey, '1535515' );
        spyOn( momentService, 'getUnixTimeInSeconds' ).and.returnValue( 1535515 );

        // when
        let actual = underTest.isCachedTimestampValid();

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method isCachedTimestampValid SHOULD return false WHEN invalid cached timestamp', () => {
        // given
        let expected = false;
        localStorage.setItem( localTimestampKey, '1535510' );
        spyOn( momentService, 'getUnixTimeInSeconds' ).and.returnValue( 1535515 );

        // when
        let actual = underTest.isCachedTimestampValid();

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method encodeSignatureString SHOULD return correct signature WHEN called', async(() => {
        // given
        let userUid = 'userUid';
        let timestamp = '1535515';
        let jwtHeaderPayloadBase64 = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyVWlkIiwiaWF0IjoxNTM1NTE1fQ';
        let expected = jwtHeaderPayloadBase64 + '.t+6hXqYRnTc_IoyYG9aMuUDosmVXNXaZAeiTNEJKKOk';
        let uint8Array = new Uint8Array( [97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101] );

        // when
        crypto.subtle.importKey(
            subtleCrypto.importKeyForSign.format,
            uint8Array,
            {
                name: algorithmName,
                hash: {
                    name: hashName
                }
            },
            false,
            subtleCrypto.importKeyForSign.usages
        ).then(( cryptoKey: CryptoKey ) => {
            underTest.encodeSignatureString( userUid, cryptoKey, timestamp )
                .then( actual => {
                    // then
                    Assert.assertSame( expected, actual );
                });
        });
    }) );

    it( 'Method generateToken SHOULD return correct token WHEN cached timestamp is valid', async(() => {
        // given
        let userUid = 'userUid';
        let expected = ['expected'];
        spyOn( underTest, 'saveMomentOfGettingApiTimestamp' );
        spyOn( underTest, 'saveApiTimestamp' );
        spyOn( underTest, 'isCachedTimestampValid' ).and.returnValue( true );
        spyOn( underTest, 'encodeSignatureString' ).and.returnValue( Promise.all( expected ) );

        // when
        getCryptoKey().then(( cryptoKey: CryptoKey ) => {
            underTest.generateToken( userUid, cryptoKey ).then( actual => {
                // then
                expect( actual ).not.toBeNull();
                expect( actual ).toEqual( expected );
                expect( underTest.saveMomentOfGettingApiTimestamp ).not.toHaveBeenCalled();
                expect( underTest.saveApiTimestamp ).not.toHaveBeenCalled();
            });
        });
    }) );

    it( 'Method generateToken SHOULD return correct token and set cached timestamp WHEN cached timestamp is invalid', async(() => {
        // given
        let userUid = 'userUid';
        let expected = ['expected'];
        spyOn( underTest, 'isCachedTimestampValid' ).and.returnValue( false );
        spyOn( underTest, 'saveMomentOfGettingApiTimestamp' );
        spyOn( underTest, 'saveApiTimestamp' );
        spyOn( underTest, 'encodeSignatureString' ).and.returnValue( Promise.all( expected ) );
        spyOn( http, 'get' ).and.returnValue( of( new HttpResponse() ) );

        // when
        getCryptoKey().then(( cryptoKey: CryptoKey ) => {
            underTest.generateToken( userUid, cryptoKey ).then( actual => {
                // then
                expect( actual ).not.toBeNull();
                expect( actual ).toEqual( expected );
                expect( underTest.saveMomentOfGettingApiTimestamp ).toHaveBeenCalled();
                expect( underTest.saveApiTimestamp ).toHaveBeenCalled();
            });
        });
    }) );

    it( 'Method generateAuthorizationHeader SHOULD return correct header WHEN called', async(() => {
        // given
        let token = ['token'];
        spyOn( underTest, 'generateCryptoKey' ).and.returnValue( getCryptoKey() );
        spyOn( underTest, 'generateToken' ).and.returnValue( token );

        // when
        let actual = underTest.generateAuthorizationHeader();

        // then
        expect( actual ).not.toBeNull();
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            let headerValue = value.get( 'Authorization' );
            expect( headerValue ).toBe( 'Bearer token' );
            expect( underTest.generateCryptoKey ).toHaveBeenCalled();
            expect( underTest.generateToken ).toHaveBeenCalled();
        });
    }) );

    it( 'Method generateRequestOptions SHOULD return correct request options WHEN called', async(() => {
        // given
        let token = ['token'];
        spyOn( underTest, 'generateCryptoKey' ).and.returnValue( getCryptoKey() );
        spyOn( underTest, 'generateToken' ).and.returnValue( token );

        // when
        let actual = underTest.generateRequestOptions();

        // then
        expect( actual ).not.toBeNull();
        actual.subscribe( value => {
            expect( value ).not.toBeNull();
            let headers = value.headers;
            let headerValue = headers.get( 'Authorization' );
            expect( headerValue ).toBe( 'Bearer token' );
            expect( underTest.generateCryptoKey ).toHaveBeenCalled();
            expect( underTest.generateToken ).toHaveBeenCalled();
        });
    }) );
});

function getCryptoKey(): PromiseLike<CryptoKey> {
    let uint8Array = new Uint8Array( [97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101] );
    return crypto.subtle.importKey(
        subtleCrypto.importKeyForSign.format,
        uint8Array,
        {
            name: 'HMAC',
            hash: {
                name: subtleCrypto.digest.algorithm.sha256
            }
        },
        false,
        subtleCrypto.importKeyForSign.usages
    );
}

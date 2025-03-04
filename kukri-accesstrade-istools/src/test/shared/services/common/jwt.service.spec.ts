import { TestBed, inject, async } from '@angular/core/testing';
import {
    JwtService,
    StringService,
    MomentService,
    subtleCrypto,
    apiRequestHeader
} from '../../../../app';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Assert } from '../../../assert';
import { Observable, of } from 'rxjs';

export class MockHttp {
    get( path: string ): Observable<any> {
        return of( '' );
    }
}

describe( 'JwtService Test', async() => {
    const algorithmName = 'HMAC';
    const hashName = subtleCrypto.digest.algorithm.sha256;
    const localTimestampKey = 'theMomentOfGettingApiTimestamp';

    let underTest: JwtService;
    let momentService: MomentService;
    let stringService: StringService;
    let http: MockHttp;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [JwtService, MomentService, StringService,
                { provide: HttpClient, useValue: new MockHttp() }]
        } );
    } );

    beforeEach( inject( [JwtService, MomentService, StringService, HttpClient], (
        jwtService: JwtService,
        momentServiceInjection: MomentService,
        stringServiceInjection: StringService,
        httpInjection: HttpClient ) => {
        momentService = momentServiceInjection;
        stringService = stringServiceInjection;
        http = httpInjection;
        underTest = jwtService;
    } ) );

    afterEach( async() => {
        localStorage.clear();
    } );

    it( 'Method loadAuthInfo SHOULD get correct items from localStorage WHEN called', () => {
        // given
        const userUid = 'userUid';
        const secretKey = 'secretKey';
        localStorage.setItem( userUid, userUid );
        localStorage.setItem( secretKey, secretKey );

        // when
        underTest.loadAuthInfo();

        // then
        Assert.assertSame( userUid, underTest.userUid );
        Assert.assertSame( secretKey, underTest.secretKey );
    } );

    it( 'Method generateCryptoKey SHOULD return a valid CryptoKey WHEN secretKey is valid', async() => {
        // given
        const secretKey = 'validSecretKey';
        const uint8Array = new Uint8Array( [97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101] );
        spyOn( stringService, 'stringToUint8Array' ).and.returnValue( uint8Array );

        // when
        const actual = await underTest.generateCryptoKey( secretKey );

        // then
        expect( actual ).not.toBeNull();

        const expected = await crypto.subtle.importKey(
            'raw',
            uint8Array,
            {
                name: algorithmName,
                hash: { name: hashName }
            },
            false,
            ['sign']
        );

        expect( actual ).toEqual( expected );
    } );

    it( 'Method generateCryptoKey SHOULD throw an error WHEN secretKey is invalid', async() => {
        // given
        const secretKey = null;
        spyOn( stringService, 'stringToUint8Array' ).and.throwError( 'Invalid secret key' );

        // when
        try {
            await underTest.generateCryptoKey( secretKey );
            fail( 'Test should have thrown an error' );
        } catch ( error: any ) {
            // then
            expect( error ).not.toBeNull();
            expect( error.message ).toBe( 'Invalid secret key' );
        }
    } );

    it( 'Method isCachedTimestampValid SHOULD return true WHEN valid cached timestamp', () => {
        // given
        const expected = true;
        localStorage.setItem( localTimestampKey, '1535515' );
        spyOn( momentService, 'getUnixTimeInSeconds' ).and.returnValue( 1535515 );

        // when
        const actual = underTest.isCachedTimestampValid();

        // then
        Assert.assertSame( expected, actual );
    } );

    it( 'Method isCachedTimestampValid SHOULD return false WHEN invalid cached timestamp', () => {
        // given
        const expected = false;
        localStorage.setItem( localTimestampKey, '1535510' );
        spyOn( momentService, 'getUnixTimeInSeconds' ).and.returnValue( 1535515 );

        // when
        const actual = underTest.isCachedTimestampValid();

        // then
        Assert.assertSame( expected, actual );
    } );

    it( 'Method encodeSignatureString SHOULD return correct signature WHEN called', async() => {
        // given
        const userUid = 'userUid';
        const timestamp = '1535515';
        const jwtHeaderPayloadBase64 = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyVWlkIiwiaWF0IjoxNTM1NTE1fQ';
        const expected = jwtHeaderPayloadBase64 + '.t+6hXqYRnTc_IoyYG9aMuUDosmVXNXaZAeiTNEJKKOk';
        const uint8Array = new Uint8Array();

        try {
            // when
            const cryptoKey: CryptoKey = await crypto.subtle.importKey(
                'raw',
                uint8Array,
                {
                    name: algorithmName,
                    hash: {
                        name: hashName
                    }
                },
                false,
                ['sign']
            );
            const actual = await underTest.encodeSignatureString( userUid, cryptoKey, timestamp );

            // then
            Assert.assertSame( expected, actual );

        } catch ( error ) {
            console.error( "Test failed with error:", error );
        }
    } );

    it( 'Method encodeSignatureString SHOULD handle empty userUid', async() => {
        // given
        const userUid = '';
        const timestamp = '1535515';
        const uint8Array = new Uint8Array();

        try {
            // when
            const cryptoKey: CryptoKey = await crypto.subtle.importKey(
                'raw',
                uint8Array,
                {
                    name: algorithmName,
                    hash: {
                        name: hashName
                    }
                },
                false,
                ['sign']
            );

            // then
            await underTest.encodeSignatureString( userUid, cryptoKey, timestamp );
            expect( true ).toBe( false, "Test case should have thrown an error" );

        } catch ( error ) {
            expect( error ).not.toBeNull( "Error should not be null" );
        }
    } );

    it( 'Method generateToken SHOULD return correct token WHEN cached timestamp is valid', async() => {
        // given
        const userUid = 'userUid';
        const expected = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyVWlkIiwiaWF0Ijp9.O3c9+h73H1sSntlyBflvi6_jqaITDBvMNds0lEwmJO4';
        const saveMomentSpy = spyOn( underTest, 'saveMomentOfGettingApiTimestamp' ).and.callThrough();
        const saveTimestampSpy = spyOn( underTest, 'saveApiTimestamp' ).and.callThrough();
        spyOn( underTest, 'isCachedTimestampValid' ).and.returnValue( true );
        spyOn( underTest, 'encodeSignatureString' ).and.returnValue( Promise.resolve( expected ) );

        // when
        getCryptoKey().then( ( cryptoKey: CryptoKey ) => {
            underTest.generateToken( userUid, cryptoKey ).then( actual => {
                // then
                expect( actual ).not.toBeNull();
                expect( actual ).toEqual( expected );
                expect( saveTimestampSpy ).not.toHaveBeenCalled();
                expect( saveMomentSpy ).not.toHaveBeenCalled();
            } );
        } );
    } );

    it( 'Method generateToken SHOULD return correct token and set cached timestamp WHEN cached timestamp is invalid', async() => {
        // given
        const userUid = 'userUid';
        const expected = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyVWlkIiwiaWF0Ijp9.O3c9+h73H1sSntlyBflvi6_jqaITDBvMNds0lEwmJO4';
        spyOn( underTest, 'isCachedTimestampValid' ).and.returnValue( false );
        const saveMomentSpy = spyOn( underTest, 'saveMomentOfGettingApiTimestamp' ).and.callThrough();
        const saveTimestampSpy = spyOn( underTest, 'saveApiTimestamp' ).and.callThrough();
        spyOn( underTest, 'encodeSignatureString' ).and.returnValue( Promise.resolve( expected ) );
        spyOn( http, 'get' ).and.returnValue( of( new HttpResponse() ) );

        const cryptoKey = await getCryptoKey();

        // when
        underTest.generateToken( userUid, cryptoKey ).then( actual => {

            // then
            expect( actual ).not.toBeNull();
            expect( actual ).toEqual( expected );
            expect( saveMomentSpy ).toHaveBeenCalled();
            expect( saveTimestampSpy ).toHaveBeenCalled();
        } );
    } );

    it( 'Method generateAuthorizationHeader SHOULD return correct header WHEN called', (done) => {
        // given
        const correlationId = 'correlationId';
        const token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJudWxsIiwiaWF0Ijp9.likHPoP6i_zw19ZO+MY9yZaCdN+iwrgm9NpmDKsoeu8';

        spyOn( underTest, 'generateCryptoKey' ).and.returnValue( getCryptoKey() );
        spyOn( underTest, 'generateToken' ).and.returnValue( Promise.resolve( token ) );

        // when
        const actual$ = underTest.generateAuthorizationHeader( correlationId );

        // then
        expect( actual$ ).not.toBeNull();
        actual$.subscribe( value => {
            expect( value ).not.toBeNull();
            const headerValue = value.get( 'Authorization' );
            expect( headerValue ).toBe( 'Bearer ' + token );
            expect( underTest.generateCryptoKey ).toHaveBeenCalled();
            expect( underTest.generateToken ).toHaveBeenCalled();
            done();
        } );
    } );

    it( 'Method generateRequestOptions SHOULD return correct request options WHEN called', ( done ) => {
        // given
        const correlationId = 'test-correlation-id';
        const token = 'test-token';
        const cryptoKey = 'test-crypto-key';
        spyOn( underTest, 'generateCryptoKey' ).and.returnValue( Promise.resolve(cryptoKey) );
        spyOn( underTest, 'generateToken' ).and.returnValue( token );

        // when
        const actual$ = underTest.generateRequestOptions( correlationId );

        // then
        actual$.subscribe( ( value ) => {
            expect( value ).not.toBeNull();
            expect( value.headers.get( 'Authorization' ) ).toBe( `Bearer ${token}` );
            expect( value.headers.get( 'Content-Type' ) ).toBe( apiRequestHeader.contentType );
            expect( value.headers.get( 'X-ACCESSTRADE-USER-TYPE' ) ).toBe( 'staff' );
            expect( value.headers.get( 'X-Correlation-ID' ) ).toBe( correlationId );
            expect( underTest.generateCryptoKey ).toHaveBeenCalledWith( underTest.secretKey );
            expect( underTest.generateToken ).toHaveBeenCalledWith( underTest.userUid, cryptoKey );
            done();
        } );
    } );

    it( 'generateOptionsDragDrop SHOULD return correct request options WHEN called', ( done ) => {
        // given
        const options = { param: 'value' };
        const token = 'test-token';
        const cryptoKey = {} as CryptoKey;
        spyOn( underTest, 'generateCryptoKey' ).and.returnValue( Promise.resolve( cryptoKey ) );
        spyOn( underTest, 'generateToken' ).and.returnValue( Promise.resolve( token ) );

        // when
        const actual$ = underTest.generateOptionsDragDrop( options );

        // then
        actual$.subscribe( ( value ) => {
            expect( value ).not.toBeNull();
            expect( value.headers.get( 'Authorization' ) ).toBe( 'Bearer test-token' );
            expect( value.headers.get( 'X-ACCESSTRADE-USER-TYPE' ) ).toBe( 'staff' );
            expect( value.param ).toBe( 'value' );
            expect( underTest.generateCryptoKey ).toHaveBeenCalledWith( underTest.secretKey );
            expect( underTest.generateToken ).toHaveBeenCalledWith( underTest.userUid, cryptoKey );
            done();
        } );
    } );

} );

function getCryptoKey(): PromiseLike<CryptoKey> {
    const uint8Array = new Uint8Array( [97, 99, 99, 101, 115, 115, 116, 114, 97, 100, 101] );
    return crypto.subtle.importKey(
        'raw',
        uint8Array,
        {
            name: 'HMAC',
            hash: {
                name: subtleCrypto.digest.algorithm.sha256
            }
        },
        false,
        ['sign']
    );
}

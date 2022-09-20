import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { SingleSignOnComponent } from '../../../app/sign-in/single-sign-on/single-sign-on.component';
import { localStorageName, socialNetworkType } from '../../../app/shared/constants';
import { InfluencerUser } from '../../../app/shared/models';
import {
    AuthService as AccessTradeAuthService,
    CryptoService,
    JwtService,
    LocalStorageService
} from '../../../app/shared/services';

export class MockActivatedRoute {
}

export class MockRouter {
    navigate(): void { }
}

class MockAccessTradeAuthService {
    authenticateOauth( influencerUser: InfluencerUser ): Observable<any> {
        return null;
    }
}

class MockJwtService {
    loadAuthInfo(): void { }
    setTimestampApiPath( countryCode: string ): void { };

}

class MockCryptoService {
    decryptAES256( encryptedMessage: string, key: string, iv: string ): string {
        return null;
    }
}

export class MockLocalStorageService {
    setItem( key: string, value: any ): void { };
    setBooleanItem( key: string, value: boolean ): void { }
}

describe( 'SingleSignOnComponent Test', () => {
    let underTest: SingleSignOnComponent;

    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const mockCryptoService = new MockCryptoService();
    const mockLocalStorageService = new MockLocalStorageService();

    const aes256SingleSignOnKey = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    const aes256SingleSignOnIv = 'iv29V5ziYK3FlV1b';

    const token: string = 'bKcxJJ5oDIhgsITU%2BwDW8q1wy9nJt%2BlJKzTFGkuuorw%3D';
    const decryptToken: string = "1234567890:SG";
    const socialNetworkId: string = '1234567890';
    const countryCode: string = 'SG';
    const influencerUser: InfluencerUser = new InfluencerUser();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        mockActivatedRoute = {
            snapshot: {
                queryParams: {
                    token: 'bKcxJJ5oDIhgsITU%2BwDW8q1wy9nJt%2BlJKzTFGkuuorw%3D',
                }
            }
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: AccessTradeAuthService, useValue: mockAccessTradeAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: CryptoService, useValue: mockCryptoService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        } );
    } );

    beforeEach(
        inject( [
            ActivatedRoute,
            Router,
            AccessTradeAuthService,
            JwtService,
            CryptoService,
            LocalStorageService
        ],
        (
            route: ActivatedRoute,
            router: Router,
            accessTradeAuthService: AccessTradeAuthService,
            jwtService: JwtService,
            cryptoService: CryptoService,
            localStorageService: LocalStorageService) => {
            underTest = new SingleSignOnComponent( route, router, accessTradeAuthService, jwtService, cryptoService, localStorageService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct value and call correct methods WHEN authenticate is success', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( decryptToken );
        spyOn( underTest, 'saveCountryCode' ).and.stub();
        spyOn( underTest, 'createUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.of( '' ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        const correlationId = 'correlationId';
        spyOn( underTest, 'getCorrelationId' ).and.returnValue( correlationId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toBe( countryCode );
        expect( mockCryptoService.decryptAES256 ).toHaveBeenCalledWith( token, aes256SingleSignOnKey, aes256SingleSignOnIv );
        expect( underTest.saveCountryCode ).toHaveBeenCalled();
        expect( underTest.createUser ).toHaveBeenCalledWith( socialNetworkId );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalledWith( influencerUser, correlationId );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard' ] );
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD set correct value and call correct methods WHEN an error occurred', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( decryptToken );
        spyOn( underTest, 'saveCountryCode' ).and.stub();
        spyOn( underTest, 'createUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        spyOn( underTest, 'redirectWithQueryParams' ).and.stub();

        // when
        underTest.ngOnInit();

        expect( underTest.countryCode ).toBe( countryCode );
        expect( mockCryptoService.decryptAES256 ).toHaveBeenCalledWith( token, aes256SingleSignOnKey, aes256SingleSignOnIv );
        expect( underTest.saveCountryCode ).toHaveBeenCalled();
        expect( underTest.createUser ).toHaveBeenCalledWith( socialNetworkId );
        expect( underTest.redirectWithQueryParams ).toHaveBeenCalledWith( '/user-redirection' );
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
    } );

    it( 'Method createUser SHOULD return correct data WHEN called', () => {
        // given
        underTest.countryCode = countryCode;

        // when
        const actual: InfluencerUser  = underTest.createUser( socialNetworkId );

        // then
        expect( actual.countryCode ).toBe( countryCode );
        expect( actual.socialNetworkId ).toBe( socialNetworkId );
        expect( actual.socialNetworkType ).toBe( socialNetworkType.google );
    } );
    
    it( 'Method saveCountryCode SHOULD call correct methods WHEN called', () => {
        // given
        underTest.countryCode = countryCode;
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();
        spyOn( mockJwtService, 'setTimestampApiPath' ).and.stub();

        // when
        underTest.saveCountryCode();

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( localStorageName.countryCode, countryCode );
        expect( mockJwtService.setTimestampApiPath ).toHaveBeenCalledWith( countryCode );
    } );

    it( 'Method saveSingleSignOn SHOULD call correct method WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'setBooleanItem' ).and.stub();

        // when
        underTest.saveSingleSignOn();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isSingleSignOn, true );
    } );
} );

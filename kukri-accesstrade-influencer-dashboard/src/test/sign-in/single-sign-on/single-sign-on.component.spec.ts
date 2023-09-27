import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { SingleSignOnComponent } from '../../../app/sign-in/single-sign-on/single-sign-on.component';
import { localStorageName, socialNetworkType } from '../../../app/shared/constants';
import { InfluencerUser } from '../../../app/shared/models';
import {
    AuthService as AccessTradeAuthService,
    CryptoService,
    JwtService,
    LocalStorageService,
    LocalizationService,
    SiteService
} from '../../../app/shared/services';

export class MockActivatedRoute {
}

export class MockRouter {
    navigate(...params : any): void { }
}

class MockAccessTradeAuthService {
    validateToken( token: string ): Observable<any> {
        return null;
    }

    saveAuthInfo( response: any ) {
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

class MockLocalizationService {
    setLanguage(): void {
        return;
    }
}

class MockSiteService {
    setCurrentSiteId(currentSiteId: number): void { }
}

describe( 'SingleSignOnComponent Test', () => {
    let underTest: SingleSignOnComponent;

    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const mockCryptoService = new MockCryptoService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockLocalizationService = new MockLocalizationService();
    const mockSiteService = new MockSiteService();

    const aes256SingleSignOnKey = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    const aes256SingleSignOnIv = 'iv29V5ziYK3FlV1b';

    const token: string = 'bKcxJJ5oDIhgsITU%2BwDW8q1wy9nJt%2BlJKzTFGkuuorw%3D';
    const decryptToken: string = "1234567890:SG";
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
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: SiteService, useValue: mockSiteService}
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
            LocalStorageService,
            LocalizationService,
            SiteService
        ],
        (
            route: ActivatedRoute,
            router: Router,
            accessTradeAuthService: AccessTradeAuthService,
            jwtService: JwtService,
            cryptoService: CryptoService,
            localStorageService: LocalStorageService,
            localizationService : LocalizationService,
            siteService: SiteService) => {
            underTest = new SingleSignOnComponent(route, router, accessTradeAuthService,
                    jwtService, cryptoService, localStorageService, localizationService,
                    siteService);
        } ) );

    it( 'Method ngOnInit SHOULD set correct value and call correct methods WHEN validateToken is success', () => {
        // given
        const decryptedToken="uid:secret:SG:123"
        const siteId = "123";
        const response = { acountId: 1, userUid: 'userUid' , secretKey: 'secretKey', countryCode: 'SG' };
        spyOn( mockAccessTradeAuthService, 'validateToken' ).and.returnValue( of( response ) );
        spyOn( underTest, 'saveCountryCode' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue(decryptedToken);
        spyOn( underTest, 'setLanguageByCountryCode' ).and.stub();
        spyOn( underTest, 'saveSiteId' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.saveCountryCode ).toHaveBeenCalled();
        expect( underTest.countryCode ).toBe( countryCode );
        expect( mockAccessTradeAuthService.validateToken ).toHaveBeenCalledWith( token );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard' ] );
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
        expect( underTest.saveSiteId ).toHaveBeenCalledWith(siteId);
    } );

    it( 'Method ngOnInit SHOULD set correct value and call correct methods WHEN an error occurred', () => {
        // given
        const decryptedToken="uid:secret:SG"
        spyOn( underTest, 'saveCountryCode' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'validateToken' ).and.returnValue( throwError( new Error ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        spyOn( underTest, 'redirectWithQueryParams' ).and.stub();
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue(decryptedToken);
        spyOn( underTest, 'saveSiteId' ).and.stub();

        // when
        underTest.ngOnInit();

        expect( underTest.countryCode ).toBe( 'SG' );
        expect( underTest.saveCountryCode ).toHaveBeenCalled();
        expect( underTest.redirectWithQueryParams ).toHaveBeenCalledWith( '/user-redirection' );
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
        expect( underTest.saveSiteId ).not.toHaveBeenCalled();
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
        const isUserSingleSignIn = true;
        spyOn( mockLocalStorageService, 'setBooleanItem' ).and.stub();

        // when
        underTest.saveSingleSignOn(isUserSingleSignIn);

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isSingleSignOn, true );
    } );

    it( 'Method saveSiteId SHOULD not call method WHEN given siteId is null', () => {
        // given
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.saveSiteId(null);

        // then
        expect(mockSiteService.setCurrentSiteId).not.toHaveBeenCalled();
    });

    it( 'Method saveSiteId SHOULD call method WHEN given siteId is not null', () => {
        // given
        const siteId = "123";
        const expectedSiteId = 123;
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.saveSiteId(siteId);

        // then
        expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledWith(expectedSiteId);
    });
} );

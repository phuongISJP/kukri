import { MatDialog } from '@angular/material/dialog';
import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { SignInComponent } from '../../app/sign-in/sign-in.component';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { AuthService, SocialUser, GoogleLoginProvider } from 'angularx-social-login';
import {
    socialNetworkType,
    InfluencerUser,
    AuthService as AccessTradeAuthService,
    JwtService,
    SiteService,
    Site,
    countryCodes,
    localStorageName,
    CryptoService,
    CountryService,
    Country,
    LocalizationService,
    LocalStorageService
} from '../../app/shared';
import { Observable, of } from 'rxjs';
import { async } from 'rxjs/internal/scheduler/async';

export class MockRouter {
    navigate(...params : any): void { }
}

class MockAuthService {
    authState: Observable<SocialUser> = null;
    signIn( providerId: string ): Promise<SocialUser> {
        return new Promise(() => { } );
    }
    signOut(): any {
        return null;
    }
}

class MockAccessTradeAuthService {
    authenticateOauth( influencerUser: InfluencerUser ): Observable<any> {
        return null;
    }
    signOut(): void {
    }
}

class MockJwtService {
    loadAuthInfo() {
    }
    setTimestampApiPath() {
    }
}

class MockActivatedRoute {
    queryParams = {
    }
    snapshot = {
        queryParams : {
            'utm_source': 'test11',
            'utm_medium': 'test12',
            'utm_content': 'test13',
            'utm_campaign': 'test14',
            'utm_term': 'test15'
        }
    }
}

class MockCryptoService {
    decryptAES256( encryptedMessage: string, key: string, iv: string ): string {
        return null;
    }
}

class MockCountryService {
    getActiveCountriesForInfluencer(): Observable<Country[]> {
        return null;
    }
}

class MockLocalizationService {
    setLanguage(): void {
        return;
    }
}

class MockDialog {
    open(): void {
        return;
    }
}

class MockLocalStorageService {
    setBooleanItem( key: string, value: boolean ): void {}
}

describe( 'SignInComponent Test', () => {
    let underTest: SignInComponent;
    let mockRouter: MockRouter;
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const mockCryptoService = new MockCryptoService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDialog: MockDialog = new MockDialog();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const defaultPhotoUrl = 'assets/images/welcome.png';
    const referralId = 15;
    const country1: Country = new Country( 'SG', 'Singapore' );
    const country2: Country = new Country( 'ID', 'Indonesia' );
    const country3: Country = new Country( 'MY', 'Malaysia' );
    const activeCountries: Country[] = [country1, country2, country3];
    const agencyId = "9";
    const language = 'en';
    const utmSource: string = 'utm_source';
    const utmMedium = 'utm_medium';
    const utmContent = 'utm_content';
    const utmCampaign = 'utm_campaign';
    const utmTerm = 'utm_term';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: AccessTradeAuthService, useValue: mockAccessTradeAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CryptoService, useValue: mockCryptoService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [AuthService, AccessTradeAuthService, JwtService, Router, ActivatedRoute, CryptoService, CountryService, LocalizationService, LocalStorageService],
        ( authService: AuthService, accessTradeAuthService: AccessTradeAuthService,
            jwtService: JwtService, router: Router, route: ActivatedRoute, cryptoService: CryptoService, countryService: CountryService, dialog: MatDialog, localizationService: LocalizationService, localStorageService: LocalStorageService ) => {
            underTest = new SignInComponent( authService, accessTradeAuthService, jwtService, router, route, cryptoService, countryService, dialog, localizationService, localStorageService );
        } ) );

    it( 'Method ngOnInit SHOULD call signOut method WHEN called', () => {
        // given
        const activeCountriesObservable: Observable<Country[]> = Observable.of( activeCountries );
        spyOn( underTest, 'signOut' ).and.stub();
        spyOn( mockCountryService, 'getActiveCountriesForInfluencer' ).and.returnValue( activeCountriesObservable );
        spyOn( underTest, 'setCountryCodeByParameter' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.signOut ).toHaveBeenCalled();
        expect( mockCountryService.getActiveCountriesForInfluencer ).toHaveBeenCalled();
        expect( underTest.setCountryCodeByParameter ).toHaveBeenCalled();
    } );

    it( 'Method signIn SHOULD call with google base information and move page WHEN google and accesstrade singIn success', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const photoUrl = 'photoUrl';
        socialUser.photoUrl = photoUrl;
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve( socialUser ) );
        spyOn( underTest, 'createUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.of( '' ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'completeSignInAction' ).and.stub();
        spyOn( underTest, 'getCorrelationId' ).and.returnValue( correlationId );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.signIn();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( GoogleLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( socialUser );
        expect( underTest.isLoggedIn ).toBeTruthy();
        expect( underTest.photoUrl ).toEqual( photoUrl );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( underTest.completeSignInAction ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    } ) );

    it( 'Method signIn SHOULD not call sign in WHEN google singIn failed', fakeAsync(() => {
        // given
        underTest.socialUser = null;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.reject("failed") );
        spyOn( underTest, 'createUser' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'redirectWithQueryParams' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.signIn();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( GoogleLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( mockAccessTradeAuthService.authenticateOauth ).not.toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
        expect( underTest.redirectWithQueryParams ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
    } ) );

    it( 'Method signIn SHOULD not move page in WHEN accesstrade singIn failed', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve( socialUser ) );
        spyOn( underTest, 'createUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'getCorrelationId' ).and.returnValue( correlationId );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.signIn();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( GoogleLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.photoUrl ).toEqual( defaultPhotoUrl );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
    }) );

    it( 'Method signIn SHOULD not move page in WHEN account type is not influencer', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve( socialUser ) );
        spyOn( underTest, 'createUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.throw( { status: 406 }) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'getCorrelationId' ).and.returnValue( correlationId );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.signIn();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( GoogleLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.photoUrl ).toEqual( defaultPhotoUrl );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
        expect( underTest.isNotInfluencer ).toBeTruthy();
    }) );

    it( 'Method signOut SHOULD remove user and not call social network sign-out method WHEN social network user is not sign-in', () => {
        // given
        mockAuthService.authState = Observable.of( null );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'signOut' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual( new SocialUser );
        expect( mockAuthService.signOut ).not.toHaveBeenCalled();
        expect( mockAccessTradeAuthService.signOut ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    } );

    it( 'Method signOut SHOULD remove user and call social network sign-out method WHEN social network user is sign-in', () => {
        // given
        mockAuthService.authState = Observable.of( new SocialUser );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signOut' ).and.callFake(function (): { then: (callback: any) => any; } {
            return ({
                then: callback => callback()
            });
        } );
        spyOn( mockAccessTradeAuthService, 'signOut' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual( new SocialUser );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAccessTradeAuthService.signOut ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    } );

    it( 'Method createUser SHOULD return correct influencer user WHEN called', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.id = "socialNetworkId";
        underTest.socialUser.authToken = "authToken";
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "LastName";
        underTest.socialUser.email = "test@test.com";
        underTest.socialUser.photoUrl = "profilePictureUrl";
        underTest.socialUser.name = "firstName MiddleName LastName";
        const middleName = "MiddleName";
        let utmParameters = new Map<string, string>();
        utmParameters.set(utmSource, utmSource);
        utmParameters.set(utmMedium, utmMedium);
        utmParameters.set(utmContent, utmContent);
        utmParameters.set(utmCampaign, utmCampaign);
        utmParameters.set(utmTerm, utmTerm);
        spyOn( underTest, 'getUtmParameters' ).and.returnValue( utmParameters );
        spyOn( underTest, 'getMiddleNameFromName' ).and.returnValue( middleName );
        spyOn( underTest, 'getReferralId' ).and.returnValue( referralId );
        spyOn( underTest, 'getParameter' ).and.returnValue( agencyId );

        // when
        const actual = underTest.createUser();

        // then
        expect( actual.countryCode ).toEqual( underTest.selectedCountry.code );
        expect( actual.socialNetworkType ).toEqual( socialNetworkType.google );
        expect( actual.socialNetworkId ).toEqual( underTest.socialUser.id );
        expect( actual.socialNetworkAuthToken ).toEqual( underTest.socialUser.authToken );
        expect( actual.firstName ).toEqual( underTest.socialUser.firstName );
        expect( actual.lastName ).toEqual( underTest.socialUser.lastName );
        expect( actual.email ).toEqual( underTest.socialUser.email );
        expect( actual.profilePictureUrl ).toEqual( underTest.socialUser.photoUrl );
        expect( actual.middleName ).toEqual( middleName );
        expect( actual.referralId ).toEqual( referralId );
        expect( actual.agencyId ).toEqual( agencyId );
        expect( actual.utmSource ).toEqual( utmSource );
        expect( actual.utmMedium ).toEqual( utmMedium );
        expect( actual.utmContent ).toEqual( utmContent );
        expect( actual.utmCampaign ).toEqual( utmCampaign );
        expect( actual.utmTerm ).toEqual( utmTerm );
    } );

    it( 'Method termsOfServiceUrl SHOULD return correct URL WHEN called', () => {
        //given
        underTest.selectedCountry.code = 'MY';

        // when
        const actual = underTest.termsOfServiceUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/tos/ACCESSTRADE_MY_TOS_FOR_PUBLISHER.pdf' );
    } );

    it( 'Method privacyPolicyUrl SHOULD return correct URL WHEN called', () => {
        //given 
        underTest.selectedCountry.code = 'MY';

        // when
        const actual = underTest.privacyPolicyUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/pp/ACCESSTRADE_MY_PRIVACY_POLICY.pdf' );
    } );

    it( 'Method completeSignInAction SHOULD call complete sign-in methods WHEN called', () => {
        // given
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.completeSignInAction();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } );

    

    it( 'Method saveCountryCode SHOULD work correctly  WHEN called', () => {
        // given
        spyOn( mockJwtService, 'setTimestampApiPath' ).and.stub();

        // when
        underTest.saveCountryCode( 'ID' );

        // then
        expect( mockJwtService.setTimestampApiPath ).toHaveBeenCalled();
        expect( localStorage.getItem( localStorageName.countryCode ) ).toBe( 'ID' );
    } );

    it( 'Method getMiddleNameFromName SHOULD return middle name WHEN middle name exist', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "lastName";
        underTest.socialUser.name = "firstName middle name lastName";
        const middleName = "middle name";

        // when
        const actual = underTest.getMiddleNameFromName();

        // then
        expect( actual ).toBe( middleName );
    } );

    it( 'Method getMiddleNameFromName SHOULD return empty string WHEN middle name does not exist', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "lastName";
        underTest.socialUser.name = "firstName lastName";
        const middleName = "";

        // when
        const actual = underTest.getMiddleNameFromName();

        // then
        expect( actual ).toBe( middleName );
    } );

    it( 'Method getReferralId SHOULD return correct value when decrypted value is number', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "15" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBe( 15 );
    } );

    it( 'Method getReferralId SHOULD return null when decrypted value is character', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "test" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method getReferralId SHOULD return null when decrypted value is empty', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.returnValue( "" );
        spyOn( underTest, 'getParameter' ).and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect( actual ).toBeNull();
    } );

    it( 'Method setCountryCodeByParameter SHOULD  work correctly  WHEN called', () => {
        //given
        const countryCodeParameter = 'SG';
        underTest.countries = activeCountries;
        underTest.selectedCountry.code = '';
        mockActivatedRoute.queryParams = Observable.of( { country: countryCodeParameter } );
        spyOn( underTest, 'saveCountryCode' ).and.stub();
        spyOn( underTest, 'setLanguageByCountryCode' ).and.stub();

        //when
        underTest.setCountryCodeByParameter();

        //then
        expect( underTest.selectedCountry.code ).toEqual( countryCodeParameter );
    } );

    it( 'Method setDefaultCountryCode SHOULD  first country code  WHEN MY is not enabled', () => {
        //given
        const activeCountriesNotHaveMY: Country[] = [country1, country2];
        underTest.countries = activeCountriesNotHaveMY;
        underTest.selectedCountry.code = '';
        spyOn( underTest, 'openDialog' ).and.stub();

        //when
        underTest.setSelectedCountryCode();

        //then
        expect( underTest.selectedCountry.code ).toEqual( country1.code );
    } );

    it( 'Method setDefaultCountryCode SHOULD  return return default country  WHEN MY is enabled', () => {
        //given
        underTest.countries = activeCountries;
        underTest.selectedCountry.code = '';
        spyOn( underTest, 'openDialog' ).and.stub();

        //when
        underTest.setSelectedCountryCode();

        //then
        expect( underTest.selectedCountry.code ).toEqual( countryCodes.malaysia );
    } );

    it( 'Method setDefaultCountryCode SHOULD  return default country code  WHEN no countries are enabled', () => {
        //given
        underTest.countries = [];
        underTest.selectedCountry.code = '';
        spyOn( underTest, 'openDialog' ).and.stub();

        //when
        underTest.setSelectedCountryCode();

        //then
        expect( underTest.selectedCountry.code ).toEqual( countryCodes.malaysia );
    } );

    it( 'Method getUtmParameters SHOULD get correct utm parameters WHEN called', () => {
        // when
        const actual = underTest.getUtmParameters();

        // then
        expect( actual.get( 'utm_source' )).toEqual( 'test11' );
        expect( actual.get( 'utm_medium' )).toEqual( 'test12' );
        expect( actual.get( 'utm_content' )).toEqual( 'test13' );
        expect( actual.get( 'utm_campaign' )).toEqual( 'test14' );
        expect( actual.get( 'utm_term' )).toEqual( 'test15' );
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    } );
} );

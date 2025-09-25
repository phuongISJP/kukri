import { inject, TestBed } from '@angular/core/testing';
import {
    AuthService,
    EMPTY,
    ItemGroup,
    JwtService,
    localStorageName,
    LocalStorageService,
    Site,
    SiteService,
    siteStatus,
} from '../../app';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { SignInComponent } from "../../app/sign-in/sign-in.component";
import { of, throwError } from "rxjs";
import { env } from '../../environments/environment';
export class MockRouter {
    navigate(): void { }
};

export class MockAuthService {
    initialUrl = "";

    signOut(): void {}

    signIn( id: string, password: string ): Observable<any> {
        return null;
    }

    get getInitialUrl(): string {
        return this.initialUrl;
    }

    set setInitialUrl( value: string ) {
        this.initialUrl = value;
    }

    sendRecoveryCodeBy( email: string, countryCode: string ): Observable<any> {
        return null;
    }
};

export class MockJwtService {
    loadAuthInfo() {
    }
}

export class MockSiteService {
    listSites() {
    }

    setCurrentSiteId() {
    }
}

export class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return null;
    }

    setItem( key: string, value: string ): void {}

    setBooleanItem( key: string, value: boolean ): void {
    }
}

describe( 'SignInComponent Test', () => {
    let underTest: SignInComponent;
    let mockRouter = new MockRouter();
    const mockAuthService = new MockAuthService();
    const mockJwtService = new MockJwtService();
    const mockSiteService = new MockSiteService();
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach( () => {
        mockRouter = {
                navigate: jasmine.createSpy( 'navigate' ),
            };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: AuthService, useValue: mockAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    });

    beforeEach( inject( [AuthService, JwtService, Router, SiteService, LocalStorageService],
        ( authService: AuthService, jwtService: JwtService, router: Router, mockSiteService: SiteService, mockLocalStorageService: LocalStorageService ) => {
            underTest = new SignInComponent( authService, jwtService, router, mockSiteService, mockLocalStorageService );
        } ) );

    it( "Method ngOnInit SHOULD call correct method WHEN called", () => {
        // given
        spyOn( mockAuthService, 'signOut' ).and.stub();
        localStorage.setItem( localStorageName.accountName, "Publisher1" );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.account.name ).toBe( localStorage.getItem(localStorageName.accountName) );
        expect( underTest.isRemembered ).toBeTruthy();
    } );

    it( "Method signIn SHOULD forward correct URL WHEN called", () => {
        // given
        underTest.account.name = "Publisher1";
        underTest.account.password = "1134";
        underTest.isRemembered = true;
        const correlationId = 'correlationId';
        const countryCode = null;
        const isGlobal = false;
        spyOn( mockAuthService, 'signIn' ).and.returnValue( of( "" ) );
        spyOn( mockJwtService, 'loadAuthInfo').and.stub();
        spyOn( underTest, 'setCurrentSite').and.stub();
        spyOn( underTest, 'saveSingleSignOn').and.stub();
        spyOn( underTest, 'getCorrelationId' ).and.returnValue( correlationId );

        // when
        underTest.signIn();

        // then
        expect( mockAuthService.signIn ).toHaveBeenCalledWith(underTest.account.name, underTest.account.password, correlationId, countryCode, isGlobal);
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( underTest.setCurrentSite ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
        expect(underTest.isAccountAuthFailed).toBeFalsy();
        expect( underTest.isSystemError ).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
    });

    it( "Method signIn SHOULD not forward URL WHEN authorization failed", () => {
        // given
        underTest.account.name = "Publisher1";
        underTest.account.password = "1134";
        underTest.isRemembered = true;
        const responseMock = { status: 401 };
        spyOn( mockAuthService, 'signIn' ).and.returnValue( throwError( () =>  responseMock ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'setCurrentSite' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.signIn();

        // then
        expect( mockAuthService.signIn ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.setCurrentSite ).not.toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
        expect( underTest.isAccountAuthFailed ).toBeTruthy();
        expect( underTest.isSystemError ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( "Method signIn SHOULD not forward URL WHEN system error occured", () => {
        // given
        underTest.account.name = "Publisher1";
        underTest.account.password = "1134";
        underTest.isRemembered = true;
        const responseMock = { status: 402 };
        spyOn( mockAuthService, 'signIn' ).and.returnValue( throwError( () =>  responseMock ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();
        spyOn( underTest, 'setCurrentSite' ).and.stub();
        spyOn( underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.signIn();

        // then
        expect( mockAuthService.signIn ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.setCurrentSite ).not.toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
        expect( underTest.isAccountAuthFailed ).toBeFalsy();
        expect( underTest.isSystemError).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( "Method setCurrentSite SHOULD call setCurrentSiteId and redirect WHEN can get the listSites", () => {
        // given
        let site1: Site = new Site;
        site1.id = 1;
        site1.status = siteStatus.reviewing;
        let site2: Site = new Site;
        site2.id = 2;
        site2.status = siteStatus.approved;

        const sites: Site[] = [site1, site2];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( of( sites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();
        spyOn( underTest, 'redirect' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( site2.id );
        expect( underTest.redirect ).toHaveBeenCalled();
    } );

    it( "Method setCurrentSite SHOULD not call setCurrentSiteId and redirect to dashboard WHEN has no active site of the listSites", () => {
        // given
        let site1: Site = new Site;
        site1.id = 1;
        site1.status = siteStatus.reviewing;
        let site2: Site = new Site;
        site2.id = 2;
        site2.status = siteStatus.reviewing;

        const sites: Site[] = [site1, site2];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( of( sites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();
        spyOn( underTest, 'redirect' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
        expect( underTest.redirect ).not.toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } );

    it( "Method redirect SHOULD call redirect with correct url WHEN targetUrl is valid", () => {
        // given
        const expectedTargetUrl: string = "google.com";
        mockAuthService.setInitialUrl = expectedTargetUrl;

        // when
        underTest.redirect();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [expectedTargetUrl] );
        expect( mockAuthService.getInitialUrl ).toEqual( EMPTY );
    } );

    it( "Method redirect SHOULD call redirect with correct url WHEN targetUrl is empty", () => {
        // given
        mockAuthService.setInitialUrl = "";

        // when
        underTest.redirect();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ["/dashboard"] );
        expect( mockAuthService.getInitialUrl ).toEqual( EMPTY );
    } );

    it("Method onCountryChanged SHOULD set selected country WHEN called", () => {
        //given
        const selectedCountry = new ItemGroup('Malaysia', 'MY');
        spyOn(underTest, 'setCurrentCountry').and.stub();

        //when
        underTest.onCountryChanged(selectedCountry);

        //thenn
        expect(underTest.setCurrentCountry).toHaveBeenCalledWith('Malaysia');
        expect(underTest.selectedCountry).toEqual(selectedCountry);
    });

    it("Method setCurrentCountry SHOULD set selected country in local storage WHEN countryName is provided", () => {
        //given
        const countryName = 'Malaysia';
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        //when
        underTest.setCurrentCountry(countryName);

        //then
        expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('selectedCountry', countryName);
    });

    it("Method setCurrentCountry SHOULD set selected country based on local storage WHEN countryCode is not provided", () => {
        //given
        const countryCode = 'MY';
        const countryName = 'Malaysia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryName);

        //when
        underTest.setCurrentCountry();

        //then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
        expect(underTest.selectedCountry).toEqual(new ItemGroup(countryName, countryCode, null, false));
    });

    it("Method setCurrentCountry SHOULD set default country WHEN no local storage value and countryCode is not provided", () => {
        //given
        const defaultCountryCode = 'ID';
        underTest.selectedCountry = new ItemGroup();
        underTest.selectedCountry.value = defaultCountryCode;
        underTest.selectedCountry.name = 'Indonesia';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(undefined);

        //when
        underTest.setCurrentCountry();

        //then
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith('selectedCountry');
    });

    it("Method showSignUpPopup SHOULD set popup visibility to true WHEN country code is ID", () => {
        // given
        underTest.isSignUpPopupVisible = false;
        const originalCountryCode = env.countryCode;
        (env as any).countryCode = 'ID';

        // when
        underTest.showSignUpPopup();

        // then
        expect(underTest.isSignUpPopupVisible).toBeTruthy();
        expect(mockRouter.navigate).not.toHaveBeenCalled();
        
        (env as any).countryCode = originalCountryCode;
    });

    it("Method showSignUpPopup SHOULD navigate to sign-up WHEN country code is VN", () => {
        // given
        underTest.isSignUpPopupVisible = false;
        const originalCountryCode = env.countryCode;
        (env as any).countryCode = 'VN';

        // when
        underTest.showSignUpPopup();

        // then
        expect(underTest.isSignUpPopupVisible).toBeFalsy();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-up']);
        
        (env as any).countryCode = originalCountryCode;
    });

    it("Method showSignUpPopup SHOULD navigate to sign-up WHEN country code is TH", () => {
        // given
        underTest.isSignUpPopupVisible = false;
        const originalCountryCode = env.countryCode;
        (env as any).countryCode = 'TH';

        // when
        underTest.showSignUpPopup();

        // then
        expect(underTest.isSignUpPopupVisible).toBeFalsy();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/sign-up']);
        
        (env as any).countryCode = originalCountryCode;
    });

    it("Method onSignUpPopupConfirmed SHOULD hide popup and redirect to Indonesia registration WHEN confirmed", () => {
        // given
        const expectedUrl = 'https://accesstrade.co.id/publisher/register';
        underTest.isSignUpPopupVisible = true;
        spyOn(window, 'open').and.stub();

        // when
        underTest.onSignUpPopupConfirmed(true);

        // then
        expect(underTest.isSignUpPopupVisible).toBeFalsy();
        expect(window.open).toHaveBeenCalledWith(expectedUrl, '_blank');
    });

    it("Method onSignUpPopupConfirmed SHOULD hide popup and not redirect WHEN cancelled", () => {
        // given
        underTest.isSignUpPopupVisible = true;
        spyOn(window, 'open').and.stub();

        // when
        underTest.onSignUpPopupConfirmed(false);

        // then
        expect(underTest.isSignUpPopupVisible).toBeFalsy();
        expect(window.open).not.toHaveBeenCalled();
    });

    it("Method initializeSignUpPopup SHOULD set correct popup configuration WHEN called", () => {
        // when
        underTest.initializeSignUpPopup();

        // then
        expect(underTest.signUpPopupConfiguration.title).toBe('Registration no longer available');
        expect(underTest.signUpPopupConfiguration.message).toBe('Registration restriction message');
        expect(underTest.signUpPopupConfiguration.actionConfirmationButtonName).toBe('Register for Indonesia');
        expect(underTest.signUpPopupConfiguration.actionCancellationButtonName).toBe('Close');
        expect(underTest.signUpPopupConfiguration.isActionConfirmationButtonLeft).toBeFalsy();
    });

});

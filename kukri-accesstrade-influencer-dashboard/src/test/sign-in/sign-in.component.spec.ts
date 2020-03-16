import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { SignInComponent } from '../../app/sign-in/sign-in.component';
import { Router } from '@angular/router';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { socialNetworkType } from '../../app/shared/constants';
import { InfluencerUser } from '../../app/shared/models';
import { AuthService as AccessTradeAushService, JwtService } from '../../app/shared/services';
import { Observable, of } from 'rxjs';

export class MockRouter {
    navigate(): void { }
};

class MockAuthService {
    authState: Observable<SocialUser>;
    signIn( providerId: string ): Promise<SocialUser> {
        return new Promise(() => {});
    };
    signOut(): Promise<any> {
        return null;
    };
}

class MockAccessTradeAushService {
    authenticateOauth( influencerUser: InfluencerUser ): Observable<any>{
        return null;
    };
    signOut(): void {
    }
}

class MockJwtService {
    loadAuthInfo() {
    }
}

describe('SignInComponent Test', () => {
    let underTest: SignInComponent;
    let mockRouter: MockRouter = new MockRouter();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockAccessTradeAushService: MockAccessTradeAushService = new MockAccessTradeAushService();
    const mockJwtService: MockJwtService = new MockJwtService();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: AccessTradeAushService, useValue: mockAccessTradeAushService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [AuthService, AccessTradeAushService, JwtService, Router],
            (authService: AuthService,accessTradeAushService: AccessTradeAushService,
                    jwtService: JwtService, router: Router) => {
        underTest = new SignInComponent(authService, accessTradeAushService, jwtService, router);
    } ) );

    it( 'Method ngOnInit SHOULD call signOut method WHEN called', () => {
        // given
        spyOn( underTest, 'signOut' ).and.stub();
        spyOn( underTest, 'saveCountryCode' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.signOut ).toHaveBeenCalled();
        expect( underTest.saveCountryCode ).toHaveBeenCalled();
    } );


    it( 'Method signInWithFacebook SHOULD call with fb base information and move page WHEN fb and accesstrade singIn success', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const photoUrl = 'photoUrl';
        socialUser.photoUrl = photoUrl;
        const influencerUser = new InfluencerUser();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createInfluencerUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAushService, 'authenticateOauth' ).and.returnValue( Observable.of( '' ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( socialUser );
        expect( underTest.isLoggedIn ).toBeTruthy();
        expect( underTest.photoUrl ).toEqual( photoUrl );
        expect( mockAccessTradeAushService.authenticateOauth ).toHaveBeenCalledWith( influencerUser );
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signInWithFacebook SHOULD not call sign in WHEN fb singIn failed', fakeAsync(() => {
        // given
        const socialUser = null;
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createInfluencerUser' ).and.stub();
        spyOn( mockAccessTradeAushService, 'authenticateOauth' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( mockAccessTradeAushService.authenticateOauth ).not.toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signInWithFacebook SHOULD not move page in WHEN accesstrade singIn failed', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const photoUrl = 'photoUrl';
        socialUser.photoUrl = photoUrl;
        const influencerUser = new InfluencerUser();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createInfluencerUser' ).and.returnValue( influencerUser );
        spyOn( mockAccessTradeAushService, 'authenticateOauth' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.photoUrl ).toEqual( photoUrl );
        expect( mockAccessTradeAushService.authenticateOauth ).toHaveBeenCalledWith( influencerUser );
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signOut SHOULD remove user WHEN called', () => {
        // given
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockAccessTradeAushService, 'signOut' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual( new SocialUser );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAccessTradeAushService.signOut ).toHaveBeenCalled();
    } );

    it( 'Method createInfluencerUser SHOULD return correct influencer user WHEN called', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.id  = "socialNetworkId";
        underTest.socialUser.authToken = "authToken";
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "LastName";
        underTest.socialUser.email = "test@test.com";

        // when
        const actual = underTest.createInfluencerUser();

        // then
        expect( actual.countryCode ).toEqual( underTest.countryCode );
        expect( actual.socialNetworkType ).toEqual( socialNetworkType.facebook );
        expect( actual.socialNetworkId ).toEqual( underTest.socialUser.id  );
        expect( actual.socialNetworkAuthToken ).toEqual( underTest.socialUser.authToken );
        expect( actual.firstName ).toEqual( underTest.socialUser.firstName );
        expect( actual.lastName ).toEqual( underTest.socialUser.lastName );
        expect( actual.email ).toEqual( underTest.socialUser.email );
    });

    it( 'Method termsOfServiceUrl SHOULD return correct URL WHEN called', () => {
        // when
        const actual = underTest.termsOfServiceUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/tos/ACCESSTRADE_MY_TOS_FOR_PUBLISHER.pdf' );
    } );

    it( 'Method privacyPolicyUrl SHOULD return correct URL WHEN called', () => {
        // when
        const actual = underTest.privacyPolicyUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/pp/ACCESSTRADE_MY_PRIVACY_POLICY_FOR_PUBLISHER.pdf' );
    } );
});

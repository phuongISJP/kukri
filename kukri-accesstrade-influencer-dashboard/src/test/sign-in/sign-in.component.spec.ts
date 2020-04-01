import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { SignInComponent } from '../../app/sign-in/sign-in.component';
import { Router } from '@angular/router';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { socialNetworkType } from '../../app/shared/constants';
import { InfluencerUser } from '../../app/shared/models';
import { AuthService as AccessTradeAuthService, JwtService } from '../../app/shared/services';
import { Observable, of } from 'rxjs';

export class MockRouter {
    navigate(): void { }
};

class MockAuthService {
    authState: Observable<SocialUser> = null;
    signIn( providerId: string ): Promise<SocialUser> {
        return new Promise(() => {});
    };
    signOut(): Promise<any> {
        return null;
    };
}

class MockAccessTradeAuthService {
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
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const defaultPhotoUrl = 'assets/images/welcome.png';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: AccessTradeAuthService, useValue: mockAccessTradeAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [AuthService, AccessTradeAuthService, JwtService, Router],
            (authService: AuthService,accessTradeAuthService: AccessTradeAuthService,
                    jwtService: JwtService, router: Router) => {
        underTest = new SignInComponent(authService, accessTradeAuthService, jwtService, router);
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
        const facebookUser = new InfluencerUser();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createFacebookUser' ).and.returnValue( facebookUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.of( '' ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( socialUser );
        expect( underTest.isLoggedIn ).toBeTruthy();
        expect( underTest.photoUrl ).toEqual( photoUrl );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalledWith( facebookUser );
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signInWithFacebook SHOULD not call sign in WHEN fb singIn failed', fakeAsync(() => {
        // given
        const socialUser = null;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createFacebookUser' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( mockAccessTradeAuthService.authenticateOauth ).not.toHaveBeenCalled();
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signInWithFacebook SHOULD not move page in WHEN accesstrade singIn failed', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const facebookUser = new InfluencerUser();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Promise.resolve(socialUser) );
        spyOn( underTest, 'createFacebookUser' ).and.returnValue( facebookUser );
        spyOn( mockAccessTradeAuthService, 'authenticateOauth' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( null );
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.photoUrl ).toEqual( defaultPhotoUrl );
        expect( mockAccessTradeAuthService.authenticateOauth ).toHaveBeenCalledWith( facebookUser );
        expect( mockJwtService.loadAuthInfo ).not.toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).not.toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signOut SHOULD remove user and not call social network sign-out method WHEN social network user is not sign-in', () => {
        // given
        mockAuthService.authState = Observable.of( null );
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'signOut' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual( new SocialUser );
        expect( mockAuthService.signOut ).not.toHaveBeenCalled();
        expect( mockAccessTradeAuthService.signOut ).toHaveBeenCalled();
    } );

    it( 'Method signOut SHOULD remove user and call social network sign-out method WHEN social network user is sign-in', () => {
        // given
        mockAuthService.authState = Observable.of( new SocialUser );
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockAccessTradeAuthService, 'signOut' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual( new SocialUser );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAccessTradeAuthService.signOut ).toHaveBeenCalled();
    } );

    it( 'Method createFacebookUser SHOULD return correct influencer user WHEN called', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.id  = "socialNetworkId";
        underTest.socialUser.authToken = "authToken";
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "LastName";
        underTest.socialUser.email = "test@test.com";
        underTest.socialUser.photoUrl = "profilePictureUrl";
        underTest.socialUser.name = "firstName MiddleName LastName";
        const middleName = "MiddleName";
        spyOn( underTest, 'getMiddleNameFromName' ).and.returnValue( middleName );

        // when
        const actual = underTest.createFacebookUser();

        // then
        expect( actual.countryCode ).toEqual( underTest.countryCode );
        expect( actual.socialNetworkType ).toEqual( socialNetworkType.facebook );
        expect( actual.socialNetworkId ).toEqual( underTest.socialUser.id  );
        expect( actual.socialNetworkAuthToken ).toEqual( underTest.socialUser.authToken );
        expect( actual.firstName ).toEqual( underTest.socialUser.firstName );
        expect( actual.lastName ).toEqual( underTest.socialUser.lastName );
        expect( actual.email ).toEqual( underTest.socialUser.email );
        expect( actual.profilePictureUrl ).toEqual( underTest.socialUser.photoUrl );
        expect( actual.middleName ).toEqual( middleName );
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

});

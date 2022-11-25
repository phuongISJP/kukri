import { fakeAsync, flush, flushMicrotasks, inject, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, GoogleLoginProvider, SocialUser } from 'angularx-social-login';
import { stringify } from 'querystring';
import { Observable } from 'rxjs';
import {
    AuthService as AccessTradeAuthService, CryptoService, InfluencerUser, JwtService, LocalStorageService
} from '../../../app/shared';
import { AccesstradeComponent } from '../../../app/sign-in/accesstrade/accesstrade.component';

export class MockRouter {
    navigate(): void { }
}

class MockAuthService {
    authState: Observable<SocialUser> = null;
    signIn(providerId: string): Promise<SocialUser> {
        return new Promise(() => { });
    }
    signOut(): Promise<any> {
        return null;
    }
}

class MockAccessTradeAuthService {
    authenticateOauth(influencerUser: InfluencerUser): Observable<any> {
        return null;
    }
    signOut(): void {
    }
    signIn(id: string, password: string, correlationId: string) {
    }
}

class MockJwtService {
    loadAuthInfo() {
    }
    setTimestampApiPath() {
    }
}

class MockLocalStorageService {
    setItem(key: string, value: any): void { }
    getStringItem(key: string): string | null { return key; }
}

class MockActivatedRoute {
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
    decryptAES256(encryptedMessage: string, key: string, iv: string): string {
        return null;
    }
}

describe('AccesstradeComponent Test', () => {
    let underTest: AccesstradeComponent;
    let mockRouter: MockRouter;
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCryptoService = new MockCryptoService();
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: AccessTradeAuthService, useValue: mockAccessTradeAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CryptoService, useValue: mockCryptoService },
            ]
        });
    });

    beforeEach(inject([AuthService, AccessTradeAuthService, JwtService, Router, ActivatedRoute, LocalStorageService, CryptoService],
        (authService: AuthService, accessTradeAuthService: AccessTradeAuthService,
            jwtService: JwtService, router: Router, activatedRoute: ActivatedRoute, localStorageService: LocalStorageService, cryptoService: CryptoService) => {
            underTest = new AccesstradeComponent(authService, accessTradeAuthService, jwtService, router, activatedRoute, localStorageService, cryptoService);
        }));

    it('Method ngOnInit SHOULD call sign out method WHEN called', () => {
        // given
        spyOn(mockAccessTradeAuthService, 'signOut').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(mockAccessTradeAuthService.signOut).toHaveBeenCalled();
    });

    it('Method getMiddleNameFromName SHOULD return middle name WHEN middle name exist', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "lastName";
        underTest.socialUser.name = "firstName middle name lastName";
        const middleName = "middle name";

        // when
        const actual = underTest.getMiddleNameFromName();

        // then
        expect(actual).toBe(middleName);
    });

    it('Method getMiddleNameFromName SHOULD return empty string WHEN middle name does not exist', () => {
        // given
        underTest.socialUser = new SocialUser();
        underTest.socialUser.firstName = "firstName";
        underTest.socialUser.lastName = "lastName";
        underTest.socialUser.name = "firstName lastName";
        const middleName = "";

        // when
        const actual = underTest.getMiddleNameFromName();

        // then
        expect(actual).toBe(middleName);
    });

    it('Method saveSingleSignOn SHOULD set correct item WHEN called', () => {
        // given
        spyOn(mockLocalStorageService, 'setItem').and.stub();

        // when
        underTest.saveSingleSignOn();

        // then
        expect(mockLocalStorageService.setItem).toHaveBeenCalled();
    });

    it('Method signInWithGoogle SHOULD call with google base information and move page WHEN google and accesstrade singIn success', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const photoUrl = 'photoUrl';
        socialUser.photoUrl = photoUrl;
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockAuthService, 'signIn').and.returnValue(Promise.resolve(socialUser));
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(Observable.of(''));
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle();

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAuthService.signIn).toHaveBeenCalledWith(GoogleLoginProvider.PROVIDER_ID);
        expect(underTest.socialUser).toEqual(socialUser);
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalledWith(influencerUser, correlationId);
        expect(mockJwtService.loadAuthInfo).toHaveBeenCalled();
        expect(underTest.completeSignInAction).toHaveBeenCalled();
    }));

    it('Method signInWithGoogle SHOULD not call sign in WHEN google singIn failed', fakeAsync(() => {
        // given
        underTest.socialUser = null;
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockAuthService, 'signIn').and.returnValue(Promise.reject("failed"));
        spyOn(underTest, 'createUser').and.stub();
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();

        // when
        underTest.signInWithGoogle();

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAuthService.signIn).toHaveBeenCalledWith(GoogleLoginProvider.PROVIDER_ID);
        expect(underTest.socialUser).toEqual(null);
        expect(mockAccessTradeAuthService.authenticateOauth).not.toHaveBeenCalled();
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
    }));

    it('Method signInWithGoogle SHOULD not move page in WHEN accesstrade singIn failed', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockAuthService, 'signIn').and.returnValue(Promise.resolve(socialUser));
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(Observable.throw(new Error('error')));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('time');

        // when
        underTest.signInWithGoogle();

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAuthService.signIn).toHaveBeenCalledWith(GoogleLoginProvider.PROVIDER_ID);
        expect(underTest.socialUser).toEqual(null);
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalledWith(influencerUser, correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
        expect(underTest.isSystemError).toBeTruthy();
        expect(underTest.systemErrorTime).toEqual('time');

    }));

    it('Method signInWithGoogle SHOULD not activeted is true WHEN response 400 error', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockAuthService, 'signIn').and.returnValue(Promise.resolve(socialUser));
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(Observable.throw({ status: 400 }));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle();

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAuthService.signIn).toHaveBeenCalledWith(GoogleLoginProvider.PROVIDER_ID);
        expect(underTest.socialUser).toEqual(null);
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalledWith(influencerUser, correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
        expect(underTest.isNotActivated).toBeTruthy();
    }));

    it('Method signInWithGoogle SHOULD not activeted is true WHEN response 406 error', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(mockAuthService, 'signIn').and.returnValue(Promise.resolve(socialUser));
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(Observable.throw({ status: 406 }));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle();

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAuthService.signIn).toHaveBeenCalledWith(GoogleLoginProvider.PROVIDER_ID);
        expect(underTest.socialUser).toEqual(null);
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalledWith(influencerUser, correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
        expect(underTest.isNotInfluencer).toBeTruthy();
    }));

    it('Method signInWithAccesstrade SHOULD call correct method WHEN account name or password is not existing', () => {
        // given
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'correlationId').and.returnValue(correlationId);
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.stub();

        // when
        underTest.signInWithAccesstrade();

        // then
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).not.toHaveBeenCalled();
    });

    it('Method signInWithAccesstrade SHOULD success WHEN not occurred problem', fakeAsync(() => {
        // given
        const correlationId = 'correlationId';
        underTest.account.name = 'name';
        underTest.account.password = 'password';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(Observable.of(''));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId);
        expect(mockJwtService.loadAuthInfo).toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
        expect(underTest.completeSignInAction).toHaveBeenCalled();
    }));

    it('Method signInWithAccesstrade SHOULD success WHEN response 400 error', fakeAsync(() => {
        // given
        const correlationId = 'correlationId';
        underTest.account.name = 'name';
        underTest.account.password = 'password';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(Observable.throwError({ status: 400 }));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).not.toHaveBeenCalled();
        expect(underTest.completeSignInAction).not.toHaveBeenCalled();
        expect(underTest.isNotInfluencer).toBeTruthy();
    }));

    it('Method signInWithAccesstrade SHOULD success WHEN response 401 error', fakeAsync(() => {
        // given
        const correlationId = 'correlationId';
        underTest.account.name = 'name';
        underTest.account.password = 'password';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(Observable.throwError({ status: 401 }));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).not.toHaveBeenCalled();
        expect(underTest.completeSignInAction).not.toHaveBeenCalled();
        expect(underTest.isAccountAuthFailed).toBeTruthy();
    }));

    it('Method signInWithAccesstrade SHOULD success WHEN response other error', fakeAsync(() => {
        // given
        const correlationId = 'correlationId';
        underTest.account.name = 'name';
        underTest.account.password = 'password';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(Observable.throwError({ status: 500 }));
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('time');

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId);
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).not.toHaveBeenCalled();
        expect(underTest.completeSignInAction).not.toHaveBeenCalled();
        expect(underTest.isSystemError).toBeTruthy();
        expect(underTest.systemErrorTime).toEqual('time');
    }));


    it('Method getReferralId SHOULD return correct value when decrypted value is number', () => {
        // given
        spyOn(mockCryptoService, 'decryptAES256').and.returnValue("15");
        spyOn(underTest, 'getParameter').and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect(actual).toBe(15);
    });

    it('Method getReferralId SHOULD return null when decrypted value is character', () => {
        // given
        spyOn(mockCryptoService, 'decryptAES256').and.returnValue("test");
        spyOn(underTest, 'getParameter').and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect(actual).toBeNull();
    });

    it('Method getReferralId SHOULD return null when decrypted value is empty', () => {
        // given
        spyOn(mockCryptoService, 'decryptAES256').and.returnValue("");
        spyOn(underTest, 'getParameter').and.stub();

        // when
        const actual = underTest.getReferralId();

        // then
        expect(actual).toBeNull();
    });

    it('Method forgetPassword SHOULD call open new window method WHEN called', () => {
        // given
        const url = 'https://url';
        const countryCode = 'ID';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue(countryCode);
        spyOn(underTest, 'getPublisherDashboardUrlBy').and.returnValue(url);
        spyOn(underTest, 'openNewWindow').and.stub();

        // when
        underTest.forgetPassword();

        // then
        expect(underTest.openNewWindow).toHaveBeenCalledWith(url + '/#/sign-in/forgot-password');
    });

    it('Method getUtmParameters SHOULD get correct utm parameters WHEN called', () => {
        // when
        const actual = underTest.getUtmParameters();

        // then
        expect(actual.get('utm_source')).toEqual('test11');
        expect(actual.get('utm_medium')).toEqual('test12');
        expect(actual.get('utm_content')).toEqual('test13');
        expect(actual.get('utm_campaign')).toEqual('test14');
        expect(actual.get('utm_term')).toEqual('test15');
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});

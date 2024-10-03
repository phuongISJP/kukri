import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import {AuthService as AccessTradeAuthService, CryptoService, InfluencerUser, JwtService, LocalStorageService, CountryService, socialNetworkType} from '../../../app/shared';
import { AccesstradeComponent } from '../../../app/sign-in/accesstrade/accesstrade.component';

export class MockRouter {
    navigate( ...params : any): void { }
}

class MockAccessTradeAuthService {
    authenticateOauth(influencerUser: InfluencerUser): any {
        return null;
    }
    signOut(): void {
    }
    signIn(id: string, password: string, correlationId: string, countryCode: string) : any {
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

class MockCountryService {
    getCountryCode(): any {}
}

describe('AccesstradeComponent Test', () => {
    let underTest: AccesstradeComponent;
    let mockRouter: MockRouter;
    const mockAccessTradeAuthService: MockAccessTradeAuthService = new MockAccessTradeAuthService();
    const mockJwtService: MockJwtService = new MockJwtService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCountryService = new MockCountryService();
    const mockCryptoService = new MockCryptoService();
    const mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const utmSource: string = 'utm_source';
    const utmMedium: string = 'utm_medium';
    const utmContent: string = 'utm_content';
    const utmCampaign: string = 'utm_campaign';
    const utmTerm: string = 'utm_term';
    const referralId = 15;
    const agencyId = "9";
    const countryCode = 'ID';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: AccessTradeAuthService, useValue: mockAccessTradeAuthService },
                { provide: JwtService, useValue: mockJwtService },
                { provide: Router, useValue: mockRouter },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CryptoService, useValue: mockCryptoService }
            ]
        });
    });

    beforeEach(inject([AccessTradeAuthService, JwtService, Router, ActivatedRoute, LocalStorageService, CountryService, CryptoService],
        (accessTradeAuthService: AccessTradeAuthService,
            jwtService: JwtService, router: Router, activatedRoute: ActivatedRoute, localStorageService: LocalStorageService, countryService: CountryService, cryptoService: CryptoService) => {
            underTest = new AccesstradeComponent(accessTradeAuthService, jwtService, router, activatedRoute, localStorageService, countryService, cryptoService);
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
        const givenName = "firstName";
        const familyName = "lastName";
        const name = "firstName middle name lastName";
        const middleName = "middle name";

        // when
        const actual = underTest.getMiddleNameFromName( name, familyName, givenName );

        // then
        expect(actual).toBe(middleName);
    });

    it('Method getMiddleNameFromName SHOULD return empty string WHEN middle name does not exist', () => {
        // given
        const givenName = "firstName";
        const familyName = "lastName";
        const name = "firstName lastName";
        const middleName = "";

        // when
        const actual = underTest.getMiddleNameFromName( name, familyName, givenName );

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
        const user = { name : "name" };
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(of(''));
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle(user);

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalled();
        expect(mockJwtService.loadAuthInfo).toHaveBeenCalled();
        expect(underTest.completeSignInAction).toHaveBeenCalled();
    }));

    it('Method signInWithGoogle SHOULD not move page in WHEN accesstrade singIn failed', fakeAsync(() => {
        // given
        const user = { name : "name" };
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(throwError(new Error('error')));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('time');

        // when
        underTest.signInWithGoogle( user );

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalled();
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
        expect(underTest.isSystemError).toBeTruthy();
        expect(underTest.systemErrorTime).toEqual('time');

    }));

    it('Method signInWithGoogle SHOULD not activeted is true WHEN response 400 error', fakeAsync(() => {
        // given
        const user = { name : "name" };
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(throwError({ status: 400 }));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle( user );

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalled();
        expect(mockJwtService.loadAuthInfo).not.toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/dashboard']);
        expect(underTest.isNotActivated).toBeTruthy();
    }));

    it('Method signInWithGoogle SHOULD not activeted is true WHEN response 406 error', fakeAsync(() => {
        // given
        const user = { name : "name" };
        const influencerUser = new InfluencerUser();
        const correlationId = 'correlationId';
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'createUser').and.returnValue(influencerUser);
        spyOn(mockAccessTradeAuthService, 'authenticateOauth').and.returnValue(throwError({ status: 406 }));
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(underTest, 'getCorrelationId').and.returnValue(correlationId);

        // when
        underTest.signInWithGoogle( user );

        // then
        tick();
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.authenticateOauth).toHaveBeenCalled();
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
        spyOn(underTest, 'getCountryCode').and.returnValue(countryCode);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(of(''));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId, countryCode);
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
        spyOn(underTest, 'getCountryCode').and.returnValue(countryCode);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(throwError({ status: 400 }));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId, countryCode);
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
        spyOn(underTest, 'getCountryCode').and.returnValue(countryCode);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(throwError({ status: 401 }));

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId, countryCode);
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
        spyOn(underTest, 'getCountryCode').and.returnValue(countryCode);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'completeSignInAction').and.stub();
        spyOn(mockJwtService, 'loadAuthInfo').and.stub();
        spyOn(mockAccessTradeAuthService, 'signIn').and.returnValue(throwError({ status: 500 }));
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('time');

        // when
        underTest.signInWithAccesstrade();

        // then
        tick();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockAccessTradeAuthService.signIn).toHaveBeenCalledWith('name', 'password', correlationId, countryCode);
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

    it('Method getCountryCode SHOULD return Malaysia country when countryCode is empty', () => {
        // given
        spyOn(mockCountryService, 'getCountryCode').and.returnValue("");

        // when
        const actual = underTest.getCountryCode();

        // then
        expect(actual).toEqual('MY');
    });

    it('Method getCountryCode SHOULD return Malaysia country when countryCode is undefined', () => {
        // given
        spyOn(mockCountryService, 'getCountryCode').and.returnValue(undefined);

        // when
        const actual = underTest.getCountryCode();

        // then
        expect(actual).toEqual('MY');
    });

    it('Method getCountryCode SHOULD return correct country when countryCode is not empty', () => {
        // given
        spyOn(mockCountryService, 'getCountryCode').and.returnValue(countryCode);

        // when
        const actual = underTest.getCountryCode();

        // then
        expect(actual).toEqual(countryCode);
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

    it( 'Method createUser SHOULD return correct influencer user WHEN called', () => {
        // given
        const user = {
            id: "socialNetworkId", familyName: "LastName", givenName: "firstName",
            email: "test@test.com", imageUrl: "profilePictureUrl", name: "firstName MiddleName LastName",
            authentication: { accessToken: "authToken" }
        };
        localStorage.setItem('countryCode', 'MY');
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
        const actual = underTest.createUser(user);

        // then
        expect( actual.countryCode ).toEqual( 'MY' );
        expect( actual.socialNetworkType ).toEqual( socialNetworkType.google );
        expect( actual.socialNetworkId ).toEqual( user.id );
        expect( actual.socialNetworkAuthToken ).toEqual( user.authentication.accessToken );
        expect( actual.firstName ).toEqual( user.givenName );
        expect( actual.lastName ).toEqual( user.familyName );
        expect( actual.email ).toEqual( user.email );
        expect( actual.profilePictureUrl ).toEqual( user.imageUrl );
        expect( actual.middleName ).toEqual( middleName );
        expect( actual.referralId ).toEqual( referralId );
        expect( actual.agencyId ).toEqual( agencyId );
        expect( actual.utmSource ).toEqual( utmSource );
        expect( actual.utmMedium ).toEqual( utmMedium );
        expect( actual.utmContent ).toEqual( utmContent );
        expect( actual.utmCampaign ).toEqual( utmCampaign );
        expect( actual.utmTerm ).toEqual( utmTerm );
    } );

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});

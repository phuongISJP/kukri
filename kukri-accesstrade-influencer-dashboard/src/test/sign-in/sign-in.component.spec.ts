import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';

import { SignInComponent } from '../../app/sign-in/sign-in.component';
import { Router } from '@angular/router';
import { AuthService, FacebookLoginProvider, SocialUser } from 'angularx-social-login';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Country, Item } from '../../app/shared/models';
import { CountryService } from '../../app/shared/services';
import { Observable, of } from 'rxjs';

export class MockRouter {
    navigate(): void { }
};

class MockAuthService {
    authState: Observable<SocialUser>;
    signIn(providerId: string): Promise<SocialUser> {
        return new Promise(() => {});
    };
    signOut(): Promise<any> {
        return null;
    };
}

class MockNgbModal {
    open(content: any): NgbModalRef {
        return null;
    };
}

class MockCountryService {
    getCountries(): Observable<Country[]> {
        return null;
    }
}

describe('SignInComponent', () => {
    let underTest: SignInComponent;
    let mockRouter: MockRouter = new MockRouter();
    const mockModalService: MockNgbModal = new MockNgbModal();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockAuthService: MockAuthService = new MockAuthService();
    const socialUser: SocialUser = new SocialUser();
    socialUser.id = 'id';
    socialUser.email = 'email';
    socialUser.authToken = 'authToken';
    socialUser.photoUrl = 'photoUrl';
    mockAuthService.authState = of( socialUser );

    beforeEach(() => {

        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: NgbModal, useValue: mockModalService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [AuthService, NgbModal, CountryService, Router],
            (authService: AuthService, modalService: NgbModal, countryService: CountryService,
                    router: Router) => {
        underTest = new SignInComponent(authService, modalService, countryService, router);
        localStorage.clear();
    } ) );

    it( 'Method ngOnInit SHOULD find countries and facebook user WHEN called', () => {
        // given
        let country1: Country = new Country();
        country1.code = 'ID';
        country1.name = 'IDName';
        country1.zoneId = 'IDZoneId';
        let country2: Country = new Country();
        country2.code = 'VN';
        country2.name = 'VNName';
        country2.zoneId = 'VNZoneId';
        const countries: Country[] = [ country1, country2 ];
        spyOn( mockCountryService, 'getCountries' ).and.returnValue( of( countries ) );
        spyOn( underTest, 'setLanguages' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countries ).toBe( countries );
        expect( underTest.country ).toBe( country1 );
        expect( underTest.setLanguages ).toHaveBeenCalled();
        expect( underTest.socialUser ).toBe( socialUser );
        expect( underTest.isLoggedIn ).toBeTruthy();
        expect( underTest.photoUrl ).toBe( 'photoUrl' );
        expect( localStorage.getItem('accountId') ).toBe( 'id' );
        expect( localStorage.getItem('userUid') ).toBe( 'email' );
        expect( localStorage.getItem('secretKey') ).toBe( 'authToken' );
    } );

    it( 'Method signInWithFacebook SHOULD call sign in with provider ID WHEN called', fakeAsync(() => {
        // given
        const socialUser = new SocialUser();
        spyOn( mockAuthService, 'signIn' ).and.returnValue(Promise.resolve(socialUser));

        // when
        underTest.signInWithFacebook();

        // then
        tick();
        expect( mockAuthService.signIn ).toHaveBeenCalledWith( FacebookLoginProvider.PROVIDER_ID );
        expect( underTest.socialUser ).toEqual( socialUser );
        expect( underTest.isLoggedIn ).toBeTruthy();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } ));

    it( 'Method signOut SHOULD remove user WHEN called', () => {
        // given
        spyOn( mockAuthService, 'signOut' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( underTest.isLoggedIn ).toBeFalsy();
        expect( underTest.socialUser ).toEqual(new SocialUser);
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( localStorage.getItem('accountId') ).toBe( '' );
        expect( localStorage.getItem('userUid') ).toBe( '' );
        expect( localStorage.getItem('secretKey') ).toBe( '' );
    } );

    it( 'Method open SHOULD set correct modal object WHEN called', () => {
        // given
        const modal = 'modal';
        let modalRef;
        spyOn( mockModalService, 'open' ).and.returnValue(modalRef);

        // when
        underTest.open(modal);

        // then
        expect( underTest.modalRef ).toBe( modalRef );
    } );

    it( 'Method closeCountry SHOULD call correct methods and set correct country WHEN called', () => {
        // given
        const content = new Country();
        const modalRef = {
            close(result?: any): void {}
        };
        spyOn( modalRef, 'close' ).and.stub();
        spyOn( underTest, 'setLanguages' ).and.stub();
        underTest.modalRef = modalRef;

        // when
        underTest.closeCountry(content);

        // then
        expect( underTest.modalRef.close ).toHaveBeenCalled();
        expect( underTest.setLanguages ).toHaveBeenCalled();
        expect( underTest.country ).toBe( content );
    } );

    it( 'Method closeLanguage SHOULD call close and set correct language WHEN called', () => {
        // given
        const content: Item<string> = new Item<string>();
        const modalRef = {
            close(result?: any): void {}
        };
        spyOn( modalRef, 'close' ).and.stub();
        underTest.modalRef = modalRef;

        // when
        underTest.closeLanguage(content);

        // then
        expect( underTest.modalRef.close ).toHaveBeenCalled();
        expect( underTest.language ).toBe( content );
    } );

    it( 'Method setLanguages SHOULD set correct languages WHEN called', () => {
        // given
        let country = new Country();
        country.code = 'SG';
        underTest.country = country;
        underTest.availableLanguagesByCountry = {
            'ID': [
                { 'name': 'id', 'value': 'Indonesia' }
            ],
            'SG': [
                { 'name': 'sg', 'value': 'Singapore' },
                { 'name': 'en', 'value': 'English' }
            ]
        };

        // when
        underTest.setLanguages();

        // then
        expect( underTest.availableLanguages ).toEqual( [
            { 'name': 'sg', 'value': 'Singapore' },
            { 'name': 'en', 'value': 'English' }
        ] );
        expect( underTest.language ).toEqual({ 'name': 'en', 'value': 'English' });
    } );

    it( 'Method termsOfServiceUrl SHOULD return correct URL WHEN called', () => {
        // given
        let country = new Country();
        country.code = 'SG';
        underTest.country = country;

        // when
        const actual = underTest.termsOfServiceUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/tos/ACCESSTRADE_SG_TOS_FOR_PUBLISHER.pdf' );
    } );

    it( 'Method privacyPolicyUrl SHOULD return correct URL WHEN called', () => {
        // given
        let country = new Country();
        country.code = 'SG';
        underTest.country = country;

        // when
        const actual = underTest.privacyPolicyUrl;

        // then
        expect( actual ).toBe( 'https://accesstrade.global/pp/ACCESSTRADE_SG_PRIVACY_POLICY_FOR_PUBLISHER.pdf' );
    } );
});

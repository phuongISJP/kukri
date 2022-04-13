import { TestBed, inject, ComponentFixture } from '@angular/core/testing';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, of, throwError } from "rxjs";
import {
    SuperSignInComponent, CryptoService, AuthService, JwtService
} from '../../../app';

export class MockRouter {
    navigate(): void { }
};

export class MockActivatedRoute {
};

export class MockCryptoService {
    decryptAES256( encryptedMessage: string, key: string, iv: string ) {
        const decryptedToken = 'userEmail:authorizationValue1234567891234567891234567891234567891234567891';
        return decryptedToken;
    }
};

export class MockAuthService {
    signOut(): void { }
    authenticate( id: string, authorization: string ): Observable<any> {
        return of( true );
    }
};

export class MockJwtService {
    loadAuthInfo(): void { }
};

describe( 'Test Super-SignIn Component: ', () => {

    let underTest: SuperSignInComponent;
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCryptoService = new MockCryptoService();
    const mockAuthService = new MockAuthService();
    const mockJwtService = new MockJwtService();
    
    const email = 'userEmail';
    const authorization = `authorizationValue1234567891234567891234567891234567891234567891`;
    const token = 'jXuiX9p2Tlv0Xe%2FHUj23BUXP26pV5j0Oqh42SCQsp3X';
    const aes256SuperSignInKey = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    const aes256SuperSignInIV = 'iv29V5ziYK3FlV1b';

    beforeEach(() => {

        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        mockActivatedRoute = {
            snapshot: {
                queryParams: {
                    token: 'jXuiX9p2Tlv0Xe%2FHUj23BUXP26pV5j0Oqh42SCQsp3X',
                    redirectUri: 'testRedirectUri'
                }
            }
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CryptoService, useValue: mockCryptoService },
                { provide: AuthService, useValue: mockAuthService },
                { provide: JwtService, useValue: mockJwtService },
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, Router, CryptoService,
        AuthService, JwtService],
        ( activatedRoute: ActivatedRoute, router: Router, cryptoService: CryptoService,
            authService: AuthService, jwtService: JwtService ) => {
            underTest = new SuperSignInComponent( activatedRoute, router, cryptoService, authService, jwtService );
        } ) );

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it( 'Method ngOnInit SHOULD authenticate user and navigate to redirectUri WHEN authentication is sucessful', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.callThrough();
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockAuthService, 'authenticate' ).and.callThrough()
        spyOn( mockJwtService, 'loadAuthInfo' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCryptoService.decryptAES256 ).toHaveBeenCalledWith( token, aes256SuperSignInKey, aes256SuperSignInIV );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAuthService.authenticate ).toHaveBeenCalledWith( email, authorization );
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['testRedirectUri'] );
    } );

    it( 'Method ngOnInit SHOULD call showErrorMessagePopup WHEN authentication is failed', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.callThrough();
        spyOn( mockAuthService, 'authenticate' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'showErrorMessagePopup' ).and.stub();
        spyOn( mockAuthService, 'signOut' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCryptoService.decryptAES256 ).toHaveBeenCalledWith( token, aes256SuperSignInKey, aes256SuperSignInIV );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAuthService.authenticate ).toHaveBeenCalledWith( email, authorization );
        expect( underTest.showErrorMessagePopup ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call showErrorMessagePopup WHEN exception occurred', () => {
        // given
        spyOn( mockCryptoService, 'decryptAES256' ).and.callThrough();
        spyOn( mockAuthService, 'authenticate' ).and.throwError( 'Exception' );
        spyOn( underTest, 'showErrorMessagePopup' ).and.stub();
        spyOn( mockAuthService, 'signOut' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCryptoService.decryptAES256 ).toHaveBeenCalledWith( token, aes256SuperSignInKey, aes256SuperSignInIV );
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockAuthService.authenticate ).toHaveBeenCalledWith( email, authorization );
        expect( underTest.showErrorMessagePopup ).toHaveBeenCalled();
    } );

    it( 'Method confirmPopup SHOULD close popup and tab WHEN called', () => {
        // given
        spyOn( underTest, 'closeBrowserWindow' ).and.stub();

        // when
        underTest.confirmPopup( true );

        // then
        expect( underTest.isVisible ).toEqual( false );
        expect( underTest.closeBrowserWindow ).toHaveBeenCalledTimes( 1 );
    } );

    it( 'Method showErrorMessagePopup SHOULD update message details and show popup WHEN called', () => {
        // given
        const expectedTittle = 'Authentication failed';
        const expectedMessage = 'Unable to authenticate. Please try later.';
        const expectedConfirmationButtonName = 'OK';
        underTest.isVisible = false;

        // when
        underTest.showErrorMessagePopup();

        // then
        expect( underTest.isVisible ).toEqual( true );
        expect( underTest.popupConfiguration.title ).toEqual( expectedTittle );
        expect( underTest.popupConfiguration.message ).toEqual( expectedMessage );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toEqual( expectedConfirmationButtonName );
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toEqual( false );
    } );
} );
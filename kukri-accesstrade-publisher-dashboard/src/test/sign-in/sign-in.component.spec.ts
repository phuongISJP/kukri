import { TestBed, inject } from '@angular/core/testing';
import {
    SignIn,
    SignInComponent,
    AuthService,
    JwtService
} from '../../app';
import { Router, ActivatedRoute } from '@angular/router';
import { availableLanguages, localStorageName } from '../../app/shared/constants/';
import { Observable } from 'rxjs/Observable';

export class MockRouter {
    navigate(): void { }
};

export class MockActivatedRoute {

};

export class MockAuthService {
    signOut(): void {}

    signIn( id: string, password: string ): Observable<any> {
        return null;
    }
};

export class MockJwtService {
    loadAuthInfo() {
    }
}

describe( 'SignInComponent Test', () => {
    let underTest: SignInComponent;
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockAuthService = new MockAuthService();
    const mockJwtService = new MockJwtService();

    beforeEach( () => {
        mockRouter = {
                navigate: jasmine.createSpy( 'navigate' ),
            };

        mockActivatedRoute = {
                snapshot: {
                    queryParams: {
                        redirectUrl: 'testRedirectUrl'
                    }
                }
            };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: AuthService, useValue: mockAuthService },
                { provide: JwtService, useValue: mockJwtService }
            ]
        } );
    });

    beforeEach( inject( [ AuthService, JwtService,Router,ActivatedRoute ],
            ( authService: AuthService, jwtService: JwtService, router: Router, activatedRoute: ActivatedRoute) => {
                  underTest = new SignInComponent( authService, jwtService, router, activatedRoute );
            } ) );

    it( "Method ngOnInit SHOULD call correct method WHEN called", () => {
        // given
        let availableLanguage: string = "English";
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
        spyOn( mockAuthService, 'signIn' ).and.returnValue( Observable.of( "" ) );
        spyOn( mockJwtService, 'loadAuthInfo').and.stub();

        // when
        underTest.signIn();

        // then
        expect( mockAuthService.signIn ).toHaveBeenCalledWith(underTest.account.name, underTest.account.password);
        expect( mockJwtService.loadAuthInfo ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['testRedirectUrl'] );
    });
});
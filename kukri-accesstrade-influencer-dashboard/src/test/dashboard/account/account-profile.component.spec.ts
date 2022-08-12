import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    PublisherAccountService,
    Account,
    AccountProfileComponent,
    AuthService
} from '../../../app';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

class MockLocation {
    back(): void { }
};

class MockRouter {
    navigate(): void { };
};

class MockPublisherAccountService {
    getAccount(): Observable<any> { return null };
};

class MockAuthService {
    signOut(): void { };
};

describe('AccountProfileComponent', () => {
    let underTest: AccountProfileComponent;
    const mockLocation: MockLocation = new MockLocation();
    const mockRouter: MockRouter = new MockRouter();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockAuthService = new MockAuthService();
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: AuthService, useValue: mockAuthService }
           ]
         });
    });

    beforeEach( inject( [Location, Router, PublisherAccountService, AuthService],
            (location: Location, router: Router, publisherAccountService: PublisherAccountService, authService: AuthService) => {
        underTest = new AccountProfileComponent(location, router, publisherAccountService, authService);
    } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', fakeAsync(() => {
        // given
        const account = initAccount();
        spyOn( mockPublisherAccountService, 'getAccount' ).and.returnValue( of( account ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();
        tick(50);

        // then
        expect( underTest.account ).toBe( account );
    }));

    it( 'Method signOut SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( mockAuthService, 'signOut' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();
        spyOn( underTest, 'reloadPage' ).and.stub();

        // when
        underTest.signOut();

        // then
        expect( mockAuthService.signOut ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.reloadPage ).toHaveBeenCalled();
    });

    it( 'Method back SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalled();
    });

    function initAccount(): any {
        const individual = new Account();
        individual.firstName = "first";
        individual.lastName = "last";
        individual.email = "email@gmail.com";

        return individual;
    }

});

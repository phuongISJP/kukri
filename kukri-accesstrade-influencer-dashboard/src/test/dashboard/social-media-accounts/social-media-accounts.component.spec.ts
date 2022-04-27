import { TestBed, inject } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from "@angular/router";
import { SocialMediaAccountsComponent } from "src/app/dashboard/social-media-accounts/social-media-accounts.component";

class MockLocation {
    back(): void { }
};

class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

describe('SocialMediaAccountsComponent', () => {
    let underTest: SocialMediaAccountsComponent;
    let mockRouter = new MockRouter();
    const mockLocation = new MockLocation();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [Location, Router],
        (
            location: Location,
            router: Router) => {
            underTest = new SocialMediaAccountsComponent( location, router );
        }) );

    it('Method back SHOULD navigate to correct url WHEN backHref is exist', () => {
        // given
        spyOn( mockRouter, 'navigate' ).and.stub();
        underTest.onActivate({backHref: "/dashboard/account/social-media-accounts"});

        // when
        underTest.back();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/account/social-media-accounts' ]);
    });

    it('Method back SHOULD move to the previous page WHEN backHref is not exist', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();
        underTest.onActivate({titlePage: ""});

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalledWith();
    });
});
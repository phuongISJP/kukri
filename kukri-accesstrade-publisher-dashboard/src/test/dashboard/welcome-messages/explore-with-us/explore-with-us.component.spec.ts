import { Observable, of } from "rxjs";
import { ExploreWithUsComponent, PublisherAccountService } from "../../../../app";
import { inject, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";

class MockPublisherAccountService {
    updateOnboardingStatus( onboardingStatus: String ): Observable<boolean> {
        return of( true );
    }
}

describe( 'Test ExploreWithUsComponent: ', () => {
    let underTest: ExploreWithUsComponent;
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter;

    beforeEach( () => {
        mockRouter = {
                navigate: jasmine.createSpy( 'navigate' ),
            };

        TestBed.configureTestingModule( {
            providers: [
                { provide: PublisherAccountService, useValue: mockPublisherAccountService},
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [PublisherAccountService, Router],
        ( publisherAccountService: PublisherAccountService, router: Router ) => {
            underTest = new ExploreWithUsComponent( publisherAccountService, router );
        } ) );

    it( 'Method tryOut SHOULD navigate to dashboard page WHEN called', () => {
        // given
        const nextPage = '/dashboard';
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( of( true ) );

        // when
        underTest.tryOut();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
    } );
} );

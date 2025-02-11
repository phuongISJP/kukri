import { JoinUsComponent, PublisherAccountService } from "../../../../app";
import { Observable, of } from "rxjs";
import { inject, TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";

class MockPublisherAccountService {
    updateOnboardingStatus( onboardingStatus: String ): Observable<boolean> {
        return of( true );
    }
}

describe( 'Test JoinUsComponent: ', () => {
    let underTest: JoinUsComponent;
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
            underTest = new JoinUsComponent( publisherAccountService, router );
        } ) );

    it( 'Method getStarted SHOULD navigate to explore with us page WHEN called', () => {
        // given
        const nextPage = '/dashboard/welcome-messages/explore-with-us';
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( of( true ) );

        // when
        underTest.getStarted();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
    } );
} );

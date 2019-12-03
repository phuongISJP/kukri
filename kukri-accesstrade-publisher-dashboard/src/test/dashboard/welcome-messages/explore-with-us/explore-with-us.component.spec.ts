import { inject, TestBed } from "@angular/core/testing";
import { ExploreWithUsComponent } from '../../../../app/dashboard/welcome-messages/explore-with-us/explore-with-us.component';
import { PublisherAccountService } from "../../../../app/shared/services";
import { Observable } from "rxjs/Observable";
import { Router } from '@angular/router';

class MockPublisherAccountService {
    updateOnboardingStatus( onboardingStatus: String ): Observable<boolean> {
        return Observable.of( true );
    }
}

class MockRouter {
    navigate(): void { }
}

describe( 'Test ExploreWithUsComponent: ', () => {
    let underTest: ExploreWithUsComponent;
    let mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();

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
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.tryOut();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
    } );
} );
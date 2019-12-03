import { inject, TestBed } from "@angular/core/testing";
import { JoinUsComponent } from '../../../../app/dashboard/welcome-messages/join-us/join-us.component';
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

describe( 'Test JoinUsComponent: ', () => {
    let underTest: JoinUsComponent;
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
            underTest = new JoinUsComponent( publisherAccountService, router );
        } ) );

    it( 'Method getStarted SHOULD navigate to explore with us page WHEN called', () => {
        // given
        const nextPage = '/dashboard/welcome-messages/explore-with-us';
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.getStarted();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
    } );
} );
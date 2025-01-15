import { inject, TestBed } from '@angular/core/testing';
import { FourthQuestionComponent, Site, SiteService } from '../../../../app';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../app/store/app.state';

class MockPublisherAccountService {
    updateIndividual(formData: FormData): Observable<boolean> {
        return of( true );
    }

    updateCorporate(formData: FormData): Observable<boolean> {
        return of( true );
    }
}

class MockRouter {
    navigate(): void { }
}

class MockSiteService { }

class MockStore {
    select() {
        return of( null );
    }
}

describe( 'FourthQuestionComponent Test', () => {
    let underTest: FourthQuestionComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockStore = new MockStore();
    const nextPage = '/dashboard/quick-questions/second-question';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Store, useValue: mockStore },
            ]
        } );
    } );

    beforeEach( inject( [Router, SiteService, Store],
        ( router: Router, siteService: SiteService, store: Store<AppState> ) => {
            underTest = new FourthQuestionComponent( router, siteService, store );
        } ) );

    it( 'Method ngOnInit SHOULD call getSiteDetails WHEN called', () => {
        // given
        spyOn( underTest, 'getSiteDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getSiteDetails ).toHaveBeenCalled();
    });

    it( 'Method nextQuestion SHOULD call updateSite WHEN when called', () => {
        // given
        const leadGeneration = "PRODUCT_AND_SERVICE_REVIEW"
        underTest.site = new Site();
        underTest.selectedLeadGeneration.name = leadGeneration;
        spyOn( underTest, 'updateSite' ).and.stub();

        // when
        underTest.finish();

        // then
        expect( underTest.updateSite ).toHaveBeenCalled();
        expect( underTest.site.leadGeneration ).toBe( leadGeneration );
    });
} );

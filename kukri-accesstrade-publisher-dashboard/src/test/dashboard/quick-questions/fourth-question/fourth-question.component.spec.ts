import { TestBed, inject } from '@angular/core/testing';
import { FourthQuestionComponent,
    CorporateAccount,
    IndividualAccount,
    PublisherAccountService,
    SiteService,
    Site } from '../../../../app';
import { Router } from '@angular/router';
import { Observable } from 'rxjs/Observable';

class MockPublisherAccountService {
    updateIndividual(formData: FormData): Observable<boolean> {
        return Observable.of( true );
    }

    updateCorporate(formData: FormData): Observable<boolean> {
        return Observable.of( true );
    }
}

class MockRouter {
    navigate(): void { }
}

class MockSiteService { }

describe( 'FourthQuestionComponent Test', () => {
    let underTest: FourthQuestionComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const nextPage = '/dashboard/quick-questions/second-question';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [PublisherAccountService, Router, SiteService],
        ( publisherAccountService: PublisherAccountService, router: Router, siteService: SiteService ) => {
            underTest = new FourthQuestionComponent( publisherAccountService, router, siteService );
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
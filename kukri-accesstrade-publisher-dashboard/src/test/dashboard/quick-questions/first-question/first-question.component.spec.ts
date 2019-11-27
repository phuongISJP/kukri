import { TestBed, inject } from '@angular/core/testing';
import { FirstQuestionComponent,
    CorporateAccount,
    IndividualAccount,
    PublisherAccountService,
    SiteService } from '../../../../app';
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

describe( 'FirstQuestionComponent Test', () => {
    let underTest: FirstQuestionComponent;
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
            underTest = new FirstQuestionComponent( publisherAccountService, router, siteService );
        } ) );

    it( 'Method ngOnInit SHOULD call getPublisherDetails WHEN called', () => {
        // given
        spyOn( underTest, 'getPublisherDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPublisherDetails ).toHaveBeenCalled();
    });

    it( 'Method nextQuestion SHOULD call individualSubmit WHEN account is individual', () => {
        // given
        underTest.individual = new IndividualAccount();
        spyOn( underTest, 'individualSubmit' ).and.stub();
        spyOn( underTest, 'corporateSubmit' ).and.stub();

        // when
        underTest.nextQuestion();

        // then
        expect( underTest.individualSubmit ).toHaveBeenCalled();
        expect( underTest.corporateSubmit ).not.toHaveBeenCalled();
    });

    it( 'Method nextQuestion SHOULD call corporateSubmit WHEN account is corporate', () => {
        // given
        underTest.corporate = new CorporateAccount();
        spyOn( underTest, 'individualSubmit' ).and.stub();
        spyOn( underTest, 'corporateSubmit' ).and.stub();

        // when
        underTest.nextQuestion();

        // then
        expect( underTest.individualSubmit ).not.toHaveBeenCalled();
        expect( underTest.corporateSubmit ).toHaveBeenCalled();
    });

    it( 'Method individualSubmit SHOULD navigate to next page WHEN updateIndividual is success', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.individualSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method individualSubmit SHOULD set isFailed to true WHEN updateIndividual failed', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.individualSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    });

    it( 'Method corporateSubmit SHOULD navigate to next page WHEN updateCorporate is success', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method corporateSubmit SHOULD set isFailed to true WHEN updateCorporate failed', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    });
} );
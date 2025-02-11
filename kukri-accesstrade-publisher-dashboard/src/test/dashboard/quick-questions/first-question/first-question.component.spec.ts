import { inject, TestBed } from '@angular/core/testing';
import {
    CorporateAccount,
    FirstQuestionComponent,
    IndividualAccount,
    PublisherAccountService,
    SiteService
} from '../../../../app';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { AppState } from '../../../../app/store/app.state';
import { Store } from '@ngrx/store';

class MockPublisherAccountService {
    updateIndividual( formData: FormData ): Observable<boolean> {
        return of( true );
    }

    updateCorporate( formData: FormData ): Observable<boolean> {
        return of( true );
    }
}

class MockRouter {
    navigate(): void {
    }
}

class MockSiteService {
}

class MockStore {
    select() {
        return of( null );
    }
}

describe( 'FirstQuestionComponent Test', () => {
    let underTest: FirstQuestionComponent;
    const mockPublisherAccountService = new MockPublisherAccountService();
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockStore = new MockStore();
    const nextPage = '/dashboard/quick-questions/second-question';

    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Store, useValue: new MockStore() },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
            ]
        } );
    } );

    beforeEach( inject( [Router, SiteService, Store, PublisherAccountService],
        ( router: Router, siteService: SiteService, store: Store<AppState>, publisherAccountService: PublisherAccountService ) => {
            underTest = new FirstQuestionComponent( router, siteService, store, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD call getPublisherDetails WHEN called', () => {
        // given
        spyOn( underTest, 'getPublisherDetails' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getPublisherDetails ).toHaveBeenCalled();
    } );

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
    } );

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
    } );

    it( 'Method individualSubmit SHOULD navigate to next page WHEN updateIndividual is success', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( of( true ) );

        // when
        underTest.individualSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method individualSubmit SHOULD set isFailed to true WHEN updateIndividual failed', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateIndividual' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );

        // when
        underTest.individualSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method corporateSubmit SHOULD navigate to next page WHEN updateCorporate is success', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( of( true ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method corporateSubmit SHOULD set isFailed to true WHEN updateCorporate failed', () => {
        // given
        spyOn( mockPublisherAccountService, 'updateCorporate' ).and.returnValue( throwError( () =>  new Error( 'error' ) ) );

        // when
        underTest.corporateSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );
} );

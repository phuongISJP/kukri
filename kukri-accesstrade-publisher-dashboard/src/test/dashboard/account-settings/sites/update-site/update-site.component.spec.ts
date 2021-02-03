import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/update-site/update-site.component';
import { SiteService, CategoryService } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
}

class MockActivatedRoute {
}

class MockSiteService {
    isAccessibleUrl() { };
}

class MockCategoryService {
}

describe( 'UpdateSiteComponent Test', () => {
    let underTest: UpdateSiteComponent;
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CategoryService, useValue: mockCategoryService }
            ]
        } );
    } );

    beforeEach( inject( [Router, ActivatedRoute, SiteService, CategoryService],
        ( router: Router, activatedRoute: ActivatedRoute, siteService: SiteService, categoryService: CategoryService ) => {
            underTest = new UpdateSiteComponent( router, activatedRoute, siteService, categoryService );
        } ) );

    it( 'Method validateSiteUrl SHOULD call update method WHEN isFacebookUrl return true', () => {
        // given
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( true );
        spyOn( underTest, 'update' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.stub();

        // when
        underTest.validateSiteUrl();

        // then
        expect( underTest.update ).toHaveBeenCalled();
        expect( mockSiteService.isAccessibleUrl ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method validateSiteUrl SHOULD call update method WHEN isFacebookUrl return false and url is accessable', () => {
        // given
        const siteURL = "www.site.test";
        underTest.site.url = siteURL;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'update' ).and.stub();

        // when
        underTest.validateSiteUrl();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.update ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method validateSiteUrl SHOULD not call update method WHEN isFacebookUrl return false and url is not accessable', () => {
        // given
        const siteURL = "www.site.test";
        underTest.site.url = siteURL;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'update' ).and.stub();

        // when
        underTest.validateSiteUrl();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.update ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN site url start with facebook url', () => {
        // given
        const siteURL = "https://facebook.com/choiTest";
        underTest.site.url = siteURL;

        // when
        const actual = underTest.isFacebookUrl();

        // then
        expect( actual ).toBeTruthy;
    } );

    it( 'Method isFacebookUrl SHOULD return false WHEN site url not start with facebook url', () => {
        // given
        const siteURL = "https://www.site.test";
        underTest.site.url = siteURL;

        // when
        const actual = underTest.isFacebookUrl();

        // then
        expect( actual ).toBeFalsy;
    } );
} );
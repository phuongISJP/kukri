import { TestBed, inject } from '@angular/core/testing';
import { Response, ResponseOptions } from "@angular/http";
import { Router } from '@angular/router';
import { CreateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/create-site/create-site.component';
import { SiteService, CategoryService, Site, ItemGroup } from '../../../../../app';
import { Observable, throwError } from 'rxjs';

class MockRouter {
    navigate(): void { };
}

class MockSiteService {
    createSite() { };
}

class MockCategoryService {
}

describe( 'CreateSiteComponent Test', () => {
    let underTest: CreateSiteComponent;
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();

    const id = 123;
    const itemName = "Beauty&Health";
    const itemValue = 1;
    const leadGeneration = "leadGeneration";
    const siteURL = "www.site.test";
    const traffic = "traffic";
    const type = "type";

    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CategoryService, useValue: mockCategoryService }
            ]
        } );
    } );

    beforeEach( inject( [Router, SiteService, CategoryService],
        ( router: Router, siteService: SiteService, categoryService: CategoryService ) => {
            underTest = new CreateSiteComponent( router, siteService, categoryService );
        } ) );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN url start with facebook', () => {
        // given
        const facebookUrl = 'https://facebook.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = facebookUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( true );
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.stub();

        // when
        underTest.create();

        // then
        expect( underTest.fetch ).not.toHaveBeenCalled( );
        expect( underTest.sendCreateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
    } );

    it( 'Method create SHOULD not call sendCreateSiteRequest method WHEN url does not start with facebook but not accessible', () => {
        // given
        const notAccessibleUrl = 'https://www.wrong.test.jp.rk';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = notAccessibleUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( throwError( "error" ) );

        // when
        underTest.create();

        // then
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.sendCreateSiteRequest ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN url does not start with facebook and accessible', () => {
        // given
        const accessibleUrl = 'https://www.google.com';
        underTest.site.url = accessibleUrl;
        underTest.isFailedAccessUrl = false;
        const response = new Response( new ResponseOptions() );
        response.status = 200;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.of( response ) );

        // when
        underTest.create();

        // then
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.sendCreateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
    } );

    it( 'Method sendCreateSiteRequest SHOULD redirect to account setting WHEN create site successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.sendCreateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/sites/show', id] );
        expect( underTest.isLoading ).toBeFalsy;
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    } );

    it( 'Method sendCreateSiteRequest SHOULD not redirect to account setting WHEN failed to create site', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.sendCreateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

     it( 'Method sendCreateSiteRequest SHOULD not redirect to account setting WHEN error occured', () => {
         // given
         const site: Site = new Site();
         underTest.site = site;
         setUpData();
         spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

         // when
         underTest.sendCreateSiteRequest();

         // then
         expect( underTest.isLoading ).toBeFalsy;
         expect( mockRouter.navigate ).not.toHaveBeenCalled();
     } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with https facebook url', () => {
        // given
        const facebookUrl = 'httPS://Facebook.com/test123';

        // when
        const actual = underTest.isFacebookUrl( facebookUrl );

        // then
        expect( actual ).toBeTruthy;
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with http facebook url', () => {
        // given
        const facebookUrl = 'http://FaceBook.com/test123';

        // when
        const actual = underTest.isFacebookUrl( facebookUrl );

        // then
        expect( actual ).toBeTruthy;
    } );

    it( 'Method isFacebookUrl SHOULD return false WHEN url does not start with facebook', () => {
        // given
        const notFacebookUrl = 'https://test.com';

        // when
        const actual = underTest.isFacebookUrl( notFacebookUrl );

        // then
        expect( actual ).toBeFalsy;
    } );

    function setUpData() {
        underTest.site.url = siteURL;
        underTest.selectedType.name = type;
        underTest.selectedTraffic.name = traffic;
        underTest.selectedLeadGeneration.name = leadGeneration;
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        underTest.selectedCategories = categories;
    }
} );
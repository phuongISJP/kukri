import { TestBed, inject } from '@angular/core/testing';
import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/update-site/update-site.component';
import { SiteService, CategoryService, Site, ItemGroup } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
    navigate(): void { };
}

class MockActivatedRoute {
}

class MockSiteService {
    updateSite() { };
}

class MockCategoryService {
}

describe( 'UpdateSiteComponent Test', () => {
    let underTest: UpdateSiteComponent;
    let mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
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

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url start with facebook', () => {
        // given
        const facebookUrl = 'https://facEbook.Com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = facebookUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( true );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.fetch ).not.toHaveBeenCalled( );
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
    } );

    it( 'Method update SHOULD not call sendUpdateSiteRequest WHEN url does not start with facebook but not accessible', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const notAccessibleUrl = 'https://www.wrong.test.jp.rk';
        underTest.site.url = notAccessibleUrl
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.update();

        // then
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.sendUpdateSiteRequest ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest WHEN url does not start with facebook and accessible', () => {
        // given
        underTest.isFailedAccessUrl = false;
        const accessibleUrl = 'https://www.google.com';
        underTest.site.url = accessibleUrl;
        const response = new Response( new ResponseOptions() );
        response.status = 200;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.of( response ) );

        // when
        underTest.update();

        // then
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
    } );

    it( 'Method sendUpdateSiteRequest SHOULD redirect to account setting WHEN update site successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.sendUpdateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/sites/show', id] );
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    } );

    it( 'Method sendUpdateSiteRequest SHOULD not redirect to account setting WHEN failed to update site', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.sendUpdateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method sendUpdateSiteRequest SHOULD not redirect to account setting WHEN error occured', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ));

        // when
        underTest.sendUpdateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with https facebook url', () => {
        // given
        const facebookUrl = 'https://facebook.com/test123';

        // when
        const actual = underTest.isFacebookUrl( facebookUrl );

        // then
        expect( actual ).toBeTruthy;
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with http facebook url', () => {
        // given
        const facebookUrl = 'http://facebook.com/test123';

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
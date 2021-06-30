import { TestBed, inject } from '@angular/core/testing';
import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router, Params } from '@angular/router';
import { UpdateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/update-site/update-site.component';
import { SiteService, CategoryService, Site, ItemGroup, CountryService } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
    navigate(): void { };
}

class MockActivatedRoute {
    params: Observable<Params> = null;
}

class MockSiteService {
    updateSite() { };
    getSite() { };
    isAccessibleUrl() { };
}

class MockCategoryService {
    getCategories() { };
}

class MockCountryService {
    isUrlAccessibleValidationEnabled() { };
}

describe( 'UpdateSiteComponent Test', () => {
    let underTest: UpdateSiteComponent;
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockCountryService = new MockCountryService();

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
        mockActivatedRoute = {
            'params': Observable.from( [{ 'siteId': id }] )
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        } );
    } );

    beforeEach( inject( [Router, ActivatedRoute, SiteService, CategoryService, CountryService],
        ( router: Router, activatedRoute: ActivatedRoute, siteService: SiteService, categoryService: CategoryService, countryService: CountryService ) => {
            underTest = new UpdateSiteComponent( router, activatedRoute, siteService, categoryService, countryService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct values methods WHEN called', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'getSite' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.categoryGroups.length ).toBe(1);
        expect( underTest.categoryGroups[0].name ).toBe(itemName);
        expect( underTest.categoryGroups[0].value ).toBe(itemValue);
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );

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
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url does not start with facebook and isUrlAccessibleValidationEnabled is false', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = false;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url does not start with facebook and isUrlAccessibleValidationEnabled is true and isAccessibleUrl return true', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteUrl );
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url does not start with facebook and isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch return success response', () => {
        // given
        const accessibleUrl = 'https://www.google.com';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = accessibleUrl;
        const response = new Response( new ResponseOptions() );
        response.status = 200;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.of( response ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url does not start with facebook and isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch throws an error', () => {
        // given
        const notAccessibleUrl = 'https://www.wrong.test.jp.rk';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = notAccessibleUrl;
        spyOn( underTest, 'isFacebookUrl' ).and.returnValue( false );
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.sendUpdateSiteRequest ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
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
        expect( underTest.isLoading ).toBeFalsy();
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
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with https facebook url', () => {
        // given
        const facebookUrl = 'https://facebook.com/test123';

        // when
        const actual = underTest.isFacebookUrl( facebookUrl );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isFacebookUrl SHOULD return true WHEN url start with http facebook url', () => {
        // given
        const facebookUrl = 'http://facebook.com/test123';

        // when
        const actual = underTest.isFacebookUrl( facebookUrl );

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isFacebookUrl SHOULD return false WHEN url does not start with facebook', () => {
        // given
        const notFacebookUrl = 'https://test.com';

        // when
        const actual = underTest.isFacebookUrl( notFacebookUrl );

        // then
        expect( actual ).toBeFalsy();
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
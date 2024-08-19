import { inject, TestBed } from '@angular/core/testing';
import { Response, ResponseOptions } from '@angular/http';
import { Router } from '@angular/router';
import {
    AccountTabPath,
    CategoryService,
    CountryService,
    ItemGroup,
    PagesService,
    PropertyTabPaths,
    Site,
    SiteService
} from '../../../../../app';
import { Observable, throwError } from 'rxjs';
import { CreatePropertyComponent } from '../../../../../app/dashboard/account-settings/sites/create-property/create-property.component';

class MockRouter {
    navigate(): void { };
}

class MockSiteService {
    sitesIsEmpty$ = Observable.of(false);
    createSite() { };
    isAccessibleUrl() { };
    reloadSites = jasmine.createSpy('reloadSites');
}

class MockCategoryService {
    getCategories() { };
}

class MockCountryService {
    isUrlAccessibleValidationEnabled() { };
}

class MockPagesService {
    pageTitle = {
        next: jasmine.createSpy('next')
    };
}

describe( 'CreatePropertyComponent Test', () => {
    let underTest: CreatePropertyComponent;
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockCountryService = new MockCountryService();
    const mockPagesService = new MockPagesService();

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
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PagesService, useValue: mockPagesService },
            ]
        } );
    } );

    beforeEach( inject( [Router, SiteService, CategoryService, CountryService, PagesService],
        ( router: Router, siteService: SiteService, categoryService: CategoryService, countryService: CountryService, pagesService: PagesService ) => {
            underTest = new CreatePropertyComponent( router, siteService, categoryService, countryService, pagesService );
            mockPagesService.pageTitle.next( 'Create Property' );
        } ) );

    it( 'Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService.sitesIsEmpty$, 'subscribe' ).and.returnValue( Observable.of( false ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.sitesIsEmpty$.subscribe ).toHaveBeenCalled();
        expect( underTest.categoryGroups.length ).toBe(1);
        expect( underTest.categoryGroups[0].name ).toBe(itemName);
        expect( underTest.categoryGroups[0].value ).toBe(itemValue);
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
    } );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN isUrlAccessibleValidationEnabled is false', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = false;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();

        // when
        underTest.create();

        // then
        expect( underTest.sendCreateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN isUrlAccessibleValidationEnabled is true and isAccessibleUrl return true', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteUrl );
        expect( underTest.sendCreateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch return success response', () => {
        // given
        const accessibleUrl = 'https://www.google.com';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = accessibleUrl;
        const response = new Response( new ResponseOptions() );
        response.status = 200;
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( Observable.of( response ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( accessibleUrl );
        expect( underTest.sendCreateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy( );
    } );

    it( 'Method create SHOULD call sendCreateSiteRequest method WHEN isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch throws an error', () => {
        // given
        const notAccessibleUrl = 'https://www.wrong.test.jp.rk';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = notAccessibleUrl;
        spyOn( underTest, 'sendCreateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'fetch' ).and.returnValue( throwError( "error" ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.fetch ).toHaveBeenCalledWith( notAccessibleUrl );
        expect( underTest.sendCreateSiteRequest ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy( );
        expect( underTest.isLoading ).toBeFalsy( );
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
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/property/details', id] );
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
        expect( underTest.isLoading ).toBeFalsy( );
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
         expect( underTest.isLoading ).toBeFalsy( );
         expect( mockRouter.navigate ).not.toHaveBeenCalled();
     } );

    it('Method goBack SHOULD navigate to AccountTabPath.profile if property is empty', () => {
        // given
        underTest.propertyEmpty = true;

        // when
        underTest.goBack();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([AccountTabPath.profile]);
    });

    it('Method goBack SHOULD navigate to PropertyTabPaths.list if property is not empty', () => {
        // given
        underTest.propertyEmpty = false;

        // when
        underTest.goBack();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([PropertyTabPaths.list]);
    });

    function setUpData() {
        underTest.site.url = siteURL;
        underTest.selectedType.name = type;
        underTest.selectedTraffic.name = traffic;
        underTest.selectedLeadGeneration.name = leadGeneration;
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        underTest.selectedCategories = categories;
    }
} );

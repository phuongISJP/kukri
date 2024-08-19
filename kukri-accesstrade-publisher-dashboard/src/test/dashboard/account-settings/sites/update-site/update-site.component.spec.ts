import { TestBed, inject } from '@angular/core/testing';
import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router, Params } from '@angular/router';
import { UpdateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/update-site/update-site.component';
import { SiteService, CategoryService, Site, ItemGroup, CountryService, siteTypes, traffics, leadGenerations } from '../../../../../app';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../app/store/app.state';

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

class MockStore {
    dispatch() { };
    select() {
        return Observable.of( null );
    }
}

describe( 'UpdateSiteComponent Test', () => {
    let underTest: UpdateSiteComponent;
    let mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockCountryService = new MockCountryService();
    const mockStore = new MockStore();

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
                { provide: CountryService, useValue: mockCountryService },
                { provide: Store, useValue: mockStore },
            ]
        } );
    } );

    beforeEach( inject( [Router, ActivatedRoute, SiteService, CategoryService, CountryService, Store],
        ( router: Router, activatedRoute: ActivatedRoute, siteService: SiteService, categoryService: CategoryService, countryService: CountryService, store: Store<AppState> ) => {
            underTest = new UpdateSiteComponent( router, activatedRoute, siteService, categoryService, countryService, store );
        } ) );

    it( 'Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        const site: Site = new Site();
        site.type = "BLOG";
        site.traffic = "PAID_SEARCH";
        site.leadGeneration = "CASHBACK";
        site.categories = categories;
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockCountryService, 'isUrlAccessibleValidationEnabled' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.categoryGroups.length ).toBe(1);
        expect( underTest.categoryGroups[0].name ).toBe(itemName);
        expect( underTest.categoryGroups[0].value ).toBe(itemValue);
        expect( underTest.isUrlAccessibleValidationEnabled ).toBeTruthy();
        expect( underTest.site.id ).toBe(id);
        expect( underTest.selectedType ).toBe(siteTypes[1]);
        expect( underTest.selectedTraffic).toBe(traffics[2]);
        expect( underTest.selectedLeadGeneration ).toBe(leadGenerations[4]);
        expect( underTest.selectedCategories.length ).toBe(1);
        expect( underTest.selectedCategories[0].name ).toBe(itemName);
        expect( underTest.selectedCategories[0].value ).toBe(itemValue);
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN isUrlAccessibleValidationEnabled is false', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = false;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN isUrlAccessibleValidationEnabled is true and isAccessibleUrl return true', () => {
        // given
        const siteUrl = 'https://site.com/test123';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = siteUrl;
        spyOn( underTest, 'sendUpdateSiteRequest' ).and.stub();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteUrl );
        expect( underTest.sendUpdateSiteRequest ).toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeFalsy();
    } );

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch return success response', () => {
        // given
        const accessibleUrl = 'https://www.google.com';
        underTest.isFailedAccessUrl = false;
        underTest.isUrlAccessibleValidationEnabled = true;
        underTest.site.url = accessibleUrl;
        const response = new Response( new ResponseOptions() );
        response.status = 200;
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

    it( 'Method update SHOULD call sendUpdateSiteRequest method WHEN url isUrlAccessibleValidationEnabled is true and isAccessibleUrl return false and fetch throws an error', () => {
        // given
        const notAccessibleUrl = 'https://www.wrong.test.jp.rk';
        underTest.isFailedAccessUrl = false;
        underTest.site.url = notAccessibleUrl;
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
        const expectedNavigateLink = '/dashboard/account-settings/property/details';
        site.id = id;
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.of( site ) );
        spyOn(mockStore, 'dispatch').and.stub();

        // when
        underTest.sendUpdateSiteRequest();

        // then
        expect( mockStore.dispatch ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [expectedNavigateLink, id] );
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    } );

    it( 'Method sendUpdateSiteRequest SHOULD not redirect to account setting WHEN failed to update site', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        const expectedNavigateLink = '/dashboard/account-settings/property/details';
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
        const expectedNavigateLink = '/dashboard/account-settings/property/details';
        setUpData();
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ));

        // when
        underTest.sendUpdateSiteRequest();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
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

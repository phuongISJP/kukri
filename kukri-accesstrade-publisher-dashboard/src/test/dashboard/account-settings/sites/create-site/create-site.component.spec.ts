import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CreateSiteComponent } from '../../../../../app/dashboard/account-settings/sites/create-site/create-site.component';
import { SiteService, CategoryService, Site, ItemGroup } from '../../../../../app';
import { Observable } from 'rxjs';

class MockRouter {
    navigate(): void { };
}

class MockSiteService {
    isAccessibleUrl() { };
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

    it( 'Method create SHOULD not create site WHEN url is not accessable ', () => {
        // given
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( mockSiteService, 'createSite' ).and.stub();

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( mockSiteService.createSite ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method create SHOULD redirect to account setting WHEN url is accessable and create site successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/sites/show', id] );
        expect( underTest.isLoading ).toBeFalsy;
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    } );

    it( 'Method create SHOULD not redirect to account setting WHEN url is accessable but failed to create site', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method create SHOULD not redirect to account setting WHEN url is accessable but error occured', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.create();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    function setUpData() {
        underTest.isFailedAccessUrl = false;
        underTest.site.url = siteURL;
        underTest.selectedType.name = type;
        underTest.selectedTraffic.name = traffic;
        underTest.selectedLeadGeneration.name = leadGeneration;
        const categories: ItemGroup[] = [new ItemGroup( itemName, itemValue )];
        underTest.selectedCategories = categories;
    }
} );
import { TestBed, inject } from '@angular/core/testing';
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
    isAccessibleUrl() { };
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

    it( 'Method update SHOULD not update site WHEN url is not accessable ', () => {
        // given
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( false ) );
        spyOn( mockSiteService, 'updateSite' ).and.stub();

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( mockSiteService.updateSite ).not.toHaveBeenCalled();
        expect( underTest.isFailedAccessUrl ).toBeTruthy;
        expect( underTest.isLoading ).toBeFalsy;
    } );

    it( 'Method update SHOULD redirect to account setting WHEN url is accessable and update site successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account-settings/sites/show', id] );
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    } );

    it( 'Method update SHOULD not redirect to account setting WHEN url is accessable but failed to update site', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.update();

        // then
        expect( mockSiteService.isAccessibleUrl ).toHaveBeenCalledWith( siteURL );
        expect( underTest.isFailedAccessUrl ).toBeFalsy;
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method update SHOULD not redirect to account setting WHEN url is accessable but error occured', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'isAccessibleUrl' ).and.returnValue( Observable.of( true ) );
        spyOn( mockSiteService, 'updateSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.update();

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
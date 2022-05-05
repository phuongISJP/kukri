import { TestBed, inject } from '@angular/core/testing';
import { Location } from '@angular/common';
import { ActivatedRoute, Params, Router } from "@angular/router";
import { CategoryService, SiteService } from 'src/app/shared/services';
import { Item, ItemGroup, Site } from 'src/app/shared/models';
import { Observable } from 'rxjs';
import { SocialMediaAccountEditorComponent } from 'src/app/dashboard/social-media-accounts';

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockCategoryService {
    getCategories() { };
};

class MockSiteService {
    getSite() { };
    getCurrentSiteId(): string { return null; };
};

class MockLocation {
    back(): void { }
};

describe('SocialMediaAccountEditorComponent', () => {
    let underTest: SocialMediaAccountEditorComponent;
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockLocation = new MockLocation();
    const itemName = "Beauty&Health";
    const itemValue = 1;

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from([{ 'accountId': 1 }]),
            'queryParams': Observable.from([{}])
        };

        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl'),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: Location, useValue: mockLocation }
            ]
        });
    });

    beforeEach(inject([SiteService, ActivatedRoute, Router, CategoryService, Location],
        (
            siteService: SiteService,
            route: ActivatedRoute,
            router: Router,
            categoryService: CategoryService,
            location: Location) => {
            underTest = new SocialMediaAccountEditorComponent(siteService, route, router, categoryService, location);
        }));

    it('Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        spyOn( underTest, 'getCurrentSiteIdFromPathParam' ).and.stub();
        spyOn( underTest, 'initSiteData' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getCurrentSiteIdFromPathParam).toHaveBeenCalled();
        expect(underTest.initSiteData).toHaveBeenCalled();
        expect(underTest.isNew ).toBe(false);
    });

    it('Method getCurrentSiteIdFromPathParam SHOULD set correct currentSiteId WHEN called', () => {
        // when
        underTest.getCurrentSiteIdFromPathParam();

        // then
        expect(underTest.currentSiteId).toBe(1);
    });

    it('Method initSiteData SHOULD set correct values WHEN called', () => {
        // given
        const categories: ItemGroup<any>[] = [new ItemGroup<any>( itemName, itemValue )];
        const selectedPromotionCategories: Item<any>[] = [new Item(itemName, itemValue, true)];
        const site: Site = new Site(1, "siteName", "siteUrl", "siteStatus", "siteType", categories,
        "siteDecription", "siteTraffic", "siteLeadGeneration", "FACEBOOK", "LEVEL1");
        site.type = "BLOG";
        site.traffic = "PAID_SEARCH";
        site.leadGeneration = "CASHBACK";
        site.categories = categories;
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.initSiteData();

        // then
        expect( underTest.site).toEqual(site);
        expect( underTest.socialMediaAccountName).toEqual('siteName');
        expect( underTest.socialMediaAccountUrl).toEqual('siteUrl');
        expect( underTest.totalFollowers).toEqual('LEVEL1');
        expect( underTest.selectedPromotionCategories ).toEqual(selectedPromotionCategories);
        expect( underTest.promotionCategories.length ).toBe(1);
        expect( underTest.promotionCategories[0].name ).toBe(itemName);
        expect( underTest.promotionCategories[0].value ).toBe(itemValue);
    });
});
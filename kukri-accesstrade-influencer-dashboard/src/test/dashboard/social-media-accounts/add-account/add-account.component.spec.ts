import { TestBed, inject } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from "@angular/router";
import { AddAccountComponent } from 'src/app/dashboard/social-media-accounts/add-account/add-account.component';
import { CategoryService, PublisherAccountService, SiteService } from 'src/app/shared/services';
import { ItemGroup, Site } from 'src/app/shared/models';
import { Observable } from 'rxjs';

class MockLocation {
    back(): void { }
};

class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockCategoryService {
    getCategories() : any { };
};

class MockSiteService {
    getCurrentSiteId(): string { return null; };
};

class MockPublisherAccountService {
    updateAccountInformation(): Observable<any> { return null };
    updateQuestionProcess(): Observable<any> { return null };
};

describe('AddAccountComponent', () => {
    let underTest: AddAccountComponent;
    const mockRouter = new MockRouter();
    const mockLocation = new MockLocation();
    const mockSiteService = new MockSiteService();
    const mockCategoryService = new MockCategoryService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const itemName = "Beauty&Health";
    const itemValue = 1;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach(inject([SiteService, Router, CategoryService, Location, PublisherAccountService],
        (
            siteService: SiteService,
            router: Router,
            categoryService: CategoryService,
            location: Location,
            publisherAccountService: PublisherAccountService) => {
            underTest = new AddAccountComponent(siteService, router, categoryService, location, publisherAccountService);
        }));

    it('Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        spyOn( underTest, 'findCategories' ).and.stub();
        spyOn( underTest, 'initTotalFollowerLevels' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.findCategories).toHaveBeenCalled();
        expect(underTest.initTotalFollowerLevels).toHaveBeenCalled();
        expect(underTest.isNew ).toBe(true);
        expect(underTest.site ).toEqual(new Site);
    });

    it('Method findCategories SHOULD set correct values WHEN called', () => {
        // given
        const categories: ItemGroup<any>[] = [new ItemGroup<any>( itemName, itemValue )];
        const site: Site = new Site();
        site.type = "BLOG";
        site.traffic = "PAID_SEARCH";
        site.leadGeneration = "CASHBACK";
        site.categories = categories;
        spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( categories ) );

        // when
        underTest.findCategories();

        // then
        expect( underTest.promotionCategories.length ).toBe(1);
        expect( underTest.promotionCategories[0].name ).toBe(itemName);
        expect( underTest.promotionCategories[0].value ).toBe(itemValue);
    });
});
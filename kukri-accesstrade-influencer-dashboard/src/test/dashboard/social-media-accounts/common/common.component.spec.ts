import { TestBed, inject } from '@angular/core/testing';
import { Router } from "@angular/router";
import { SiteService } from 'src/app/shared/services';
import { Item, ItemGroup, Site } from 'src/app/shared/models';
import { Observable } from 'rxjs';
import { CommonComponent } from 'src/app/dashboard/social-media-accounts/common/common.component';
import { url } from 'inspector';
import { socialMediaType } from 'src/app/shared/constants';

class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockSiteService {
    upsertSite() { };
    getSite() { };
};

describe('CommonComponent', () => {
    let underTest: CommonComponent;
    const mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();

    const id = 123;
    const itemName = "Beauty&Health";
    const itemValue = "1";
    const siteURL = "www.youtube.com";
    const siteName = "test";
    const totalFollowers = 'LEVEL1';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach(inject([SiteService, Router],
        (
            siteService: SiteService,
            router: Router) => {
            underTest = new CommonComponent(siteService, router);
        }));

    it('Method submitSocialMediaAccountForm SHOULD redirect to correct social-media-accounts page WHEN isNew AND upsertSite successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        underTest.isNew = true;
        setUpData();
        spyOn( mockSiteService, 'upsertSite' ).and.returnValue( Observable.of( site ) );
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.submitSocialMediaAccountForm();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account/social-media-accounts'] );
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    });

    it('Method submitSocialMediaAccountForm SHOULD not redirect any page WHEN failed to upsertSite', () => {
        // given
        const site: Site = new Site();
        underTest.site = site;
        setUpData();
        spyOn( mockSiteService, 'upsertSite' ).and.returnValue( Observable.of( site ) );
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.submitSocialMediaAccountForm();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    });

    it('Method submitSocialMediaAccountForm SHOULD redirect to correct social-media-accounts page WHEN isNew is false AND upsertSite successfully', () => {
        // given
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        underTest.isNew = false;
        setUpData();
        spyOn( mockSiteService, 'upsertSite' ).and.returnValue( Observable.of( site ) );
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.submitSocialMediaAccountForm();

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account/social-media-accounts', site.id, 'account-details'] );
        expect( underTest.site.categories.length ).toBe(1);
        expect( underTest.site.categories[0].name ).toBe(itemName);
        expect( underTest.site.categories[0].value ).toBe(itemValue);
    });

    it('Method getSocialMediaTypeBy SHOULD return correct socialMediaType WHEN called', () => {
        // gỉven
        const site: Site = new Site();
        site.id = id;
        underTest.site = site;
        const expectedSocialMediaType = socialMediaType.facebook;

        // when
        const actual = underTest.getSocialMediaTypeBy("www.facebook.com");

        // then
        expect( actual ).toBe(expectedSocialMediaType);
    });

    it('Method isChangedTextInfo SHOULD return true WHEN change socialMediaAccountName', () => {
        // given
        const site: Site = new Site();
        site.name = "siteName 1";
        underTest.site = site;
        underTest.socialMediaAccountName = "siteName 2";

        // when
        const actual = underTest.isChangedTextInfo();

        // then
        expect( actual ).toBeTruthy();
    });

    it('Method isChangedTextInfo SHOULD return false WHEN not change socialMediaAccountName and socialMediaAccountUrl', () => {
        // given
        const site: Site = new Site();
        site.name = "siteName 1";
        site.url = "siteUrl 1";
        underTest.site = site;
        underTest.socialMediaAccountName = "siteName 1";
        underTest.socialMediaAccountUrl = "siteUrl 1";

        // when
        const actual = underTest.isChangedTextInfo();

        // then
        expect( actual ).toBeFalsy();
    });

    it('Method isChangedCategory SHOULD return true WHEN selectedPromotionCategories not exist in site categories ', () => {
        // given
        const categories: ItemGroup<any>[] = [new ItemGroup<any>( itemName, itemValue )];
        const selectedPromotionCategories: Item<any>[] = [new Item("abc", itemValue, true)];
        const site: Site = new Site();
        site.categories = categories;
        underTest.site = site;
        underTest.selectedPromotionCategories = selectedPromotionCategories;

        // when
        const actual = underTest.isChangedCategory();

        // then
        expect( actual ).toBeTruthy();
    });

    it('Method isChangedCategory SHOULD return true WHEN selectedPromotionCategories size is not the same with site categories ', () => {
        // given
        const categories: ItemGroup<any>[] = [new ItemGroup<any>( itemName, itemValue ), new ItemGroup<any>( itemName, itemValue )];
        const selectedPromotionCategories: Item<any>[] = [new Item(itemName, itemValue, true)];
        const site: Site = new Site();
        site.categories = categories;
        underTest.site = site;
        underTest.selectedPromotionCategories = selectedPromotionCategories;

        // when
        const actual = underTest.isChangedCategory();

        // then
        expect( actual ).toBeTruthy();
    });

    it('Method isChangedCategory SHOULD return false WHEN selectedPromotionCategories exist in site categories ', () => {
        // given
        const categories: ItemGroup<any>[] = [new ItemGroup<any>( itemName, itemValue )];
        const selectedPromotionCategories: Item<any>[] = [new Item(itemName, itemValue, true)];
        const site: Site = new Site();
        site.categories = categories;
        underTest.site = site;
        underTest.selectedPromotionCategories = selectedPromotionCategories;

        // when
        const actual = underTest.isChangedCategory();

        // then
        expect( actual ).toBeFalsy();
    });

    function setUpData() {
        underTest.site.url = siteURL;
        underTest.socialMediaAccountName = siteName;
        underTest.totalFollowers = totalFollowers;
        const categories: ItemGroup<string>[] = [new ItemGroup( itemName, itemValue )];
        underTest.selectedPromotionCategories = categories;
    }
});
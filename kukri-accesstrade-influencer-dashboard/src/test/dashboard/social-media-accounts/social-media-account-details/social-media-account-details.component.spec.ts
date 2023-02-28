import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from "@angular/router";
import { LocalizationService, SiteService } from 'src/app/shared/services';
import { ItemGroup, Site } from 'src/app/shared/models';
import { Observable } from 'rxjs';
import { SocialMediaAccountDetailsComponent } from 'src/app/dashboard/social-media-accounts';

class MockRouter {
    navigate(...params : any): void { };
    navigateByUrl(): void { };
};

class MockSiteService {
    getSite() : any { };
    deleteSite() : any { };
    listSites(): any { };
};

class MockActivatedRoute {
    params: Observable<Params> = null;
    queryParams: Observable<Params> = null;
};

class MockLocalizationService {
    localize() {};
}

describe('SocialMediaAccountDetailsComponent', () => {
    let underTest: SocialMediaAccountDetailsComponent;
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockLocalizationService = new MockLocalizationService();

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
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        });
    });

    beforeEach(inject([Router, SiteService, ActivatedRoute, LocalizationService],
        (
            router: Router,
            siteService: SiteService,
            route: ActivatedRoute,
            localizationService: LocalizationService) => {
            underTest = new SocialMediaAccountDetailsComponent(router, siteService, route, localizationService);
        }));

    it('Method findSite SHOULD set correct values WHEN getSite return correct site AND listSites return more than 1 site', () => {
        // given
        const categories: ItemGroup<string>[] = [new ItemGroup("itemName", "itemValue")];
        let site1: Site = new Site(1, "siteName", "siteUrl", "siteStatus", "siteType", categories,
            "siteDecription", "siteTraffic", "siteLeadGeneration", "FACEBOOK", "LEVEL1");
        let site2: Site = new Site(1, "siteName", "siteUrl", "siteStatus", "siteType", categories,
            "siteDecription", "siteTraffic", "siteLeadGeneration", "FACEBOOK", "LEVEL1");
        const sites = [ site2, site1 ];
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( site1 ) );
        spyOn( mockSiteService, 'listSites' ).and.returnValue(  Observable.of( sites ));

        // when
        underTest.findSite();

        // then
        expect(underTest.site).toEqual(site1);
        expect(underTest.totalFollowers).toEqual('0 ~ 999');
        expect(underTest.titlePage).toEqual('siteName');
        expect(underTest.isShowDeleteButton).toEqual(true);
    });

    it('Method findSite SHOULD set correct values WHEN getSite return correct site AND listSites return only 1 site', () => {
        // given
        const categories: ItemGroup<string>[] = [new ItemGroup("itemName", "itemValue")];
        let site1: Site = new Site(1, "siteName", "siteUrl", "siteStatus", "siteType", categories,
            "siteDecription", "siteTraffic", "siteLeadGeneration", "FACEBOOK", "LEVEL1");
        const sites = [ site1 ];
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( site1 ) );
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );

        // when
        underTest.findSite();

        // then
        expect(underTest.site).toEqual(site1);
        expect(underTest.totalFollowers).toEqual('0 ~ 999');
        expect(underTest.titlePage).toEqual('siteName');
        expect(underTest.isShowDeleteButton).toEqual(false);
    });

    it('Method getCurrentSiteIdFromPathParam SHOULD set correct currentSiteId WHEN called', () => {
        // when
        underTest.getCurrentSiteIdFromPathParam();

        // then
        expect(underTest.currentSiteId).toBe(1);
    });

    it( 'Method redirectTo SHOULD navigate correct uri WHEN called', () => {
        // given
        const expectedSiteId = '1';

        // when
        underTest.redirectTo(expectedSiteId);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account/social-media-accounts/edit/', expectedSiteId]);
    });

    it( 'Method confirmDeleateAccount SHOULD set showDeleteAccountPopup to false WHEN isDeletionConfirmed is false', () => {
        // given
        const isDeletionConfirmed = false;

        // when
        underTest.confirmDeleateAccount(isDeletionConfirmed);

        // then
        expect( underTest.showDeleteAccountPopup ).toBeFalsy();
    });

    it( 'Method confirmDeleateAccount SHOULD redirect to social media accounts page WHEN isDeletionConfirmed and deleteSite successfully', () => {
        // given
        const isDeletionConfirmed = true;
        spyOn( mockSiteService, 'deleteSite' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.confirmDeleateAccount(isDeletionConfirmed);

        // then
        expect( underTest.isLoading ).toBeFalsy;
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account/social-media-accounts']);
    });

    it( 'Method back SHOULD redirect to social media accounts page WHEN called', () => {
        // when
        underTest.back();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account/social-media-accounts']);
    });

});

import { TestBed, inject } from '@angular/core/testing';
import { Router } from "@angular/router";
import { SocialMediaAccountInfoComponent } from 'src/app/dashboard/social-media-accounts';
import { SiteService } from 'src/app/shared/services';
import { Site } from 'src/app/shared/models';
import { socialMediaType } from 'src/app/shared/constants';
import { Observable } from 'rxjs-compat/Observable';
import { Location } from '@angular/common';

class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockSiteService {
    listSites() { };
    setCurrentSiteId(): void {
        return;
    }
};

class MockLocation {
    back(): void { }
};

describe('SocialMediaAccountInfoComponent', () => {
    let underTest: SocialMediaAccountInfoComponent;
    let mockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockLocation = new MockLocation();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: Location, useValue: mockLocation }
            ]
        });
    });

    beforeEach(inject([SiteService, Router, Location],
        (
            siteService: SiteService,
            router: Router,
            location: Location) => {
            underTest = new SocialMediaAccountInfoComponent(siteService, router, location);
        }));

    it('Method findSites SHOULD set correct site data WHEN called', () => {
        // given
        let site1: Site = createSite(68390, "test2", "url2", socialMediaType.facebook);
        let site2: Site = createSite(68391, "test1", "url1", socialMediaType.facebook);
        let site3: Site = createSite(12, "test3", "url3", socialMediaType.other);
        let site4: Site = createSite(68392, "test4", "url4", socialMediaType.youtube);
        const sites = [site1, site2, site3, site4];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.findSites();

        // then
        expect(underTest.sites).toEqual(sites);
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( 68390 );
    });

    it('Method getOtherName SHOULD return correct data WHEN called', () => {
        // given
        let site = new Site();
        site.name = "Test A B C"
        const expected = "TABC"

        // when
        const actual = underTest.getOtherName(site);

        // then
        expect(actual).toEqual(expected);
    });

    function createSite(id: number, name: string, url: string, socialMediaType: string): Site {
        let site: Site = new Site();
        site.id = id;
        site.name = name;
        site.url = url;
        site.status = 'APPROVED';
        site.socialMediaType = socialMediaType;
        return site;
    }
});
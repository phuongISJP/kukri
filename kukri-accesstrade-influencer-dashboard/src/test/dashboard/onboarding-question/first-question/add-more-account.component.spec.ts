import { TestBed, inject } from '@angular/core/testing';
import { Router } from "@angular/router";
import { PublisherAccountService, SiteService } from 'src/app/shared/services';
import { ItemGroup, Site } from 'src/app/shared/models';
import { Observable } from 'rxjs';
import { AddMoreAccountComponent } from 'src/app/dashboard/onboarding-question/first-question';
import { socialMediaType } from 'src/app/shared/constants/social-media-type';

class MockRouter {
    navigate(): void { }
};

class MockSiteService {
    listSites() { };
    setCurrentSiteId(): void {
        return;
    }
};

class MockPublisherAccountService {
    updateAccountInformation(): Observable<any> { return null };
    updateQuestionProcess(): Observable<any> { return null };
};

describe('AddMoreAccountComponent', () => {
    let underTest: AddMoreAccountComponent;
    let mockRouter = new MockRouter();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' )
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach(inject([PublisherAccountService, SiteService, Router],
        (
            publisherAccountService: PublisherAccountService,
            siteService: SiteService,
            router: Router) => {
            underTest = new AddMoreAccountComponent(publisherAccountService, siteService, router);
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

        it( 'Method next SHOULD work correctly WHEN called', () => {
            // given
            spyOn( underTest, 'showLoader' ).and.stub();
            spyOn( underTest, 'hideLoader' ).and.stub();
            spyOn( mockPublisherAccountService, 'updateQuestionProcess' ).and.returnValue( Observable.of( true ) );
    
            // when 
            underTest.next();
    
            // then
            expect( underTest.showLoader ).toHaveBeenCalled();
            expect( underTest.hideLoader ).toHaveBeenCalled();
            expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/onboarding-question/second-question']);
        });

        it( 'Method redirectAddAccount SHOULD redirect to correct url WHEN called', () => {
            // when 
            underTest.redirectAddAccount();
    
            // then
            expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/account/social-media-accounts/add-account']);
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
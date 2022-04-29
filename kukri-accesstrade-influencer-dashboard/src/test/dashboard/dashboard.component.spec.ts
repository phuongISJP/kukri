import { inject, TestBed } from "@angular/core/testing";
import { SiteService, PublisherAccountService } from "../../app/shared/services";
import { DashboardComponent } from "../../app/dashboard/dashboard.component";
import { Site } from "../../app/shared/models/account-settings/site.model";
import { Observable } from "rxjs/Observable";
import { Router } from '@angular/router';
import { OnboardingQuestionProgresses, socialMediaType } from "src/app";

class MockRouter {
    navigate(): void { };
};

class MockSiteService {
    listSites() { };
    setCurrentSiteId(): void {
        return;
    }
};
class MockPublisherAccountService {
    getOnboardingQuestionProgress() { };
}

describe('Test DashboardComponent: ', () => {
    let underTest: DashboardComponent;
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate')
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach(inject([SiteService, PublisherAccountService, Router],
        (siteService: SiteService, publisherAccountService: PublisherAccountService, router: Router) => {
            underTest = new DashboardComponent(siteService, router, publisherAccountService);
        }));

    it('Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn(underTest, 'checkOnboardingQuestionProgress').and.stub();
        spyOn( underTest, 'setCurrentSite' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.checkOnboardingQuestionProgress).toHaveBeenCalled();
        expect( underTest.setCurrentSite ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to edit page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size greater than or equal to 1', () => {
        // given
        let site1: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        let site2: Site = createSite(2, "test2", "url2", socialMediaType.facebook);
        const sites = [site2, site1];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));
        
        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/account/social-media-accounts/edit', 2]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to first question page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size is 0', () => {
        // given
        const sites = [];
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/first-question']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to second question page WHEN API onboardingQuestionProgress is AFFILIATE_MARKETING_EXPERIENCE', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/second-question']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to third question page WHEN API onboardingQuestionProgress is CONTACT_INFO', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.CONTACT_INFO));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/third-question']);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN API onboardingQuestionProgress is FINISH', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(Observable.of(OnboardingQuestionProgresses.FINISH));

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
    });

    it( 'Method setCurrentSite SHOULD set correct site number into localStorage WHEN called', () => {
        //given 
        const site1: Site = new Site();
        site1.id = 1;
        site1.name = 'site 1';
        site1.status = 'REVIEWING';
        const site2: Site = new Site();
        site2.id = 2;
        site2.name = 'site 2';
        site2.status = 'APPROVED';
        const sites: Site[] = [site1, site2];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledTimes( 1 );
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( 2 );
    } );

    it( 'Method setCurrentSite SHOULD set CurrentSiteId is null in localStorage WHEN listSite do not have approved site', () => {
        //given 
        const site1: Site = new Site();
        site1.id = 1;
        site1.name = 'site 1';
        site1.status = 'REVIEWING';
        const sites: Site[] = [site1];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledTimes( 1 );
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( null );
    } );

    it( 'Method setCurrentSite SHOULD set CurrentSiteId is null in localStorage WHEN get listSites successfully and sites is empty', () => {
        // given
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( [] ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledTimes( 1 );
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( null );
    } );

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

import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    Site,
    socialMediaType
} from '../../../app';
import { Observable } from 'rxjs';
import { PublisherAccountService, SiteService } from '../../../app/shared/services';
import { OnboardingQuestionComponent } from 'src/app/dashboard/onboarding-question/onboarding-question.component';
import { OnboardingQuestionProgresses } from 'src/app/shared/constants/onboarding-question-progress';


class MockRouter {
    navigate(): void { };
    navigateByUrl(): void { };
};

class MockSiteService {
    listSites() { };
};

class MockPublisherAccountService {
    getOnboardingQuestionProgress() {};
};

describe('OnboardingQuestionComponent', () => {
    let underTest: OnboardingQuestionComponent;
    let mockRouter: MockRouter = new MockRouter();
    const mockSiteService = new MockSiteService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            navigateByUrl: jasmine.createSpy('navigateByUrl'),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach(inject([SiteService, Router, PublisherAccountService],
        (siteService: SiteService, router: Router, publisherAccountService: PublisherAccountService) => {
            underTest = new OnboardingQuestionComponent(siteService, router, publisherAccountService);
        }));

    it('Method checkOnboardingQuestionProgress SHOULD navigate to edit page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size greater than or equal to 1', () => {
        // given
        let site1: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        let site2: Site = createSite(2, "test2", "url2", socialMediaType.facebook);
        const sites = [site2, site1];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT ) );

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/account/social-media-accounts/edit', 2 ]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to first question page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size is 0', () => {
        // given
        const sites = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT ) );

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/onboarding-question/first-question' ]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to second question page WHEN API onboardingQuestionProgress is AFFILIATE_MARKETING_EXPERIENCE', () => {
        // given
        const sites = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE ) );

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/onboarding-question/second-question' ]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to third question page WHEN API onboardingQuestionProgress is CONTACT_INFO', () => {
        // given
        const sites = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.CONTACT_INFO ) );

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard/onboarding-question/third-question' ]);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN API onboardingQuestionProgress is FINISH', () => {
        // given
        const sites = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.FINISH ) );

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith([ '/dashboard' ]);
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
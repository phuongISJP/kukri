import { Renderer2 } from '@angular/core';
import { inject, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { DashboardComponent } from '../../app/dashboard/dashboard.component';
import {
    localStorageName,
    LocalStorageService,
    OnboardingQuestionProgresses,
    PublisherAccountService,
    Site,
    SiteService,
    socialMediaType
} from '../../app';

class MockRouter {
    navigate(...params: any): void {
    };
};


class MockRenderer2 {
};

class MockSiteService {
    listSites(): any {
    };

    setCurrentSiteId(...params: any): void {
        return;
    }

    getCurrentSiteId(): string {
        return null;
    }
};

class MockPublisherAccountService {
    getOnboardingQuestionProgress(): any {
    };
}

class MockLocalStorageService {
    getBooleanItem(key: string): boolean {
        return true;
    }

    setBooleanItem(key: string, value: boolean): void {
    }
}

describe('Test DashboardComponent: ', () => {
    let underTest: DashboardComponent;

    let mockSiteService: MockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    let mockRenderer2 = new MockRenderer2();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();


    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate')
        };

        TestBed.configureTestingModule({
            providers: [
                {provide: LocalStorageService, useValue: mockLocalStorageService},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter},
                {provide: SiteService, useValue: mockSiteService},
                {provide: Renderer2, useValue: mockRenderer2},

            ]
        });
    });

    beforeEach(inject([SiteService, PublisherAccountService, Router, LocalStorageService, Renderer2],
        (siteService: SiteService, publisherAccountService: PublisherAccountService, router: Router, localStorageService: LocalStorageService, renderer2: Renderer2) => {
            underTest = new DashboardComponent(siteService, publisherAccountService, router, localStorageService, renderer2);
        }));

    it('Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn(underTest, 'checkOnboardingQuestionProgress').and.stub();
        spyOn(underTest, 'insertChatWidget').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.checkOnboardingQuestionProgress).toHaveBeenCalled();
        expect(underTest.insertChatWidget).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to edit page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size greater than or equal to 1', () => {
        // given
        const site1: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        const site2: Site = createSite(2, "test2", "url2", socialMediaType.facebook);
        const sites = [site2, site1];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(false);
        spyOn(underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/first-question/edit-account', 2]);
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to first question add account page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size is 0', () => {
        // given
        const sites = [];
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT));
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(false);
        spyOn(underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/first-question/add-account']);
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to second question page WHEN API onboardingQuestionProgress is AFFILIATE_MARKETING_EXPERIENCE', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE));
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(false);
        spyOn(underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/second-question']);
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to third question page WHEN API onboardingQuestionProgress is CONTACT_INFO', () => {
        // given
        const sites = [];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.CONTACT_INFO));
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(false);
        spyOn(underTest, 'saveSingleSignOn').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard/onboarding-question/third-question']);
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN API onboardingQuestionProgress is FINISH', () => {
        // given
        const site: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        const sites = [site];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.FINISH));
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(false);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'setCurrentSite').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).toHaveBeenCalled();
        expect(underTest.setCurrentSite).toHaveBeenCalledWith(site, sites);
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN user is single sign on', () => {
        // given
        const site: Site = createSite(1, "test1", "url1", socialMediaType.facebook);
        const sites = [site];
        spyOn(underTest, 'showLoader').and.stub();
        spyOn(underTest, 'hideLoader').and.stub();
        spyOn(mockSiteService, 'listSites').and.returnValue(of(sites));
        spyOn(mockPublisherAccountService, 'getOnboardingQuestionProgress').and.returnValue(of(OnboardingQuestionProgresses.CONTACT_INFO));
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(true);
        spyOn(underTest, 'saveSingleSignOn').and.stub();
        spyOn(underTest, 'setCurrentSite').and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect(underTest.showLoader).toHaveBeenCalled();
        expect(underTest.hideLoader).toHaveBeenCalled();
        expect(underTest.saveSingleSignOn).not.toHaveBeenCalled();
        expect(underTest.setCurrentSite).toHaveBeenCalledWith(site, sites);
    });

    it( 'Method setCurrentSite SHOULD not to have been called WHEN current site ID in site list', () => {
        // given
        const currentSiteId = '1';
        const site1: Site = new Site();
        site1.id = 1;
        site1.name = 'site 1';
        site1.status = 'APPROVED';
        const sites = [site1];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite( site1, sites );

        // then
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
    } );

    it( 'Method setCurrentSite SHOULD set correct site number into localStorage WHEN current site ID is null', () => {
        // given
        const currentSiteId = null;
        const approvedSite: Site = new Site();
        approvedSite.id = 1;
        approvedSite.name = 'site 1';
        approvedSite.status = 'APPROVED';
        const sites = [approvedSite];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite( approvedSite, sites );

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( 1 );
    } );

    it( 'Method setCurrentSite SHOULD set correct site number into localStorage WHEN current site ID is not in sites', () => {
        // given
        const currentSiteId = '2';
        const approvedSite: Site = new Site();
        approvedSite.id = 1;
        approvedSite.name = 'site 1';
        approvedSite.status = 'APPROVED';
        const sites = [approvedSite];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite( approvedSite, sites );

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( approvedSite.id );
    } );

    it('Method saveSingleSignOn SHOULD call correct method WHEN called', () => {
        // given
        spyOn(mockLocalStorageService, 'setBooleanItem').and.stub();

        // when
        underTest.saveSingleSignOn();

        // then
        expect(mockLocalStorageService.setBooleanItem).toHaveBeenCalledWith(localStorageName.isSingleSignOn, false);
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

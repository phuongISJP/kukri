import {inject, TestBed} from '@angular/core/testing';
import {NavigationEnd, Router} from '@angular/router';
import {Observable} from 'rxjs/Observable';
import {DashboardComponent} from '../../app/dashboard/dashboard.component';
import {
    BankAccountService, Campaign,
    CampaignService,
    CountryService,
    CryptoService,
    ErrorLogService,
    IndividualAccount,
    localStorageName,
    LocalStorageService,
    menuItemIds, PagesService,
    PublisherAccountService,
    ReferralService,
    Site,
    SiteService,
    tutorialStep
} from '../../app';
import {BehaviorSubject, of} from 'rxjs';

class MockLocalStorageService {
    getStringItem(key: string): string | null {
        return '';
    }

    getBooleanItem(key: string): boolean {
        return null;
    }
}

class MockSiteService {
    listSites(): Observable<Site[]> {
        return of([]);
    }

    getCurrentSiteId() {
    }

    setCurrentSiteId() {
    }
}

class MockErrorLogService {
    commitAvailableErrorLog() {
    }
}

class MockPublisherAccountService {
    getOnboardingStatus(): Observable<String> {
        return null;
    }

    generateSingleSignOnKey(): Observable<String> {
        return null;
    }

    getIsSmartLinkTagIsEnabled(): Observable<boolean> {
        return null;
    }

    getAccount(): Observable<any> {
        return null;
    }

    setPublisherAccount(publisherAccount: any) {
        return null;
    }

    accountSettingsChecking(): Observable<any> {
        return null;
    }
}

class MockReferralService {
    findReferralCampaignId(): Observable<boolean> {
        return null;
    }
}

class MockCampaignService {
    latestCampaigns: BehaviorSubject<any> = new BehaviorSubject<any>([]);
    findCampaignStatus(campaignId: number): Observable<any> {
        return null;
    }
    getLatestCampaigns() : Observable<any> {
        return null;
    }
}

class MockCountryService {
    publisherCountryCode: BehaviorSubject<any> = new BehaviorSubject<any>('SG');
    isSuperPointEnabled() {
    }

    getPublisherCountryCode() {
    }
}

class MockCryptoService {
    encryptAES256(message: string, key: string, iv: string): string {
        return null;
    }
}

class MockBankAccountService {
    bankAccountIsRequired: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    bankAccountIsRequired$ = this.bankAccountIsRequired.asObservable();

    setBankAccountIsRequired(isRequired: boolean) {
        return null;
    };
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

describe('Test DashboardComponent: ', () => {
    let underTest: DashboardComponent;
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockErrorLogService: MockErrorLogService = new MockErrorLogService();
    let mockRouter: { navigate: any; events: any };
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockReferralService: MockReferralService = new MockReferralService();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockCryptoService = new MockCryptoService();
    const isSingleSignOn = true;
    const mockBankAccountService: MockBankAccountService = new MockBankAccountService();
    const mockPagesService = new MockPagesService();
    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate'),
            events: Observable.of(null)
        };

        TestBed.configureTestingModule({
            providers: [
                {provide: SiteService, useValue: mockSiteService},
                {provide: ErrorLogService, useValue: mockErrorLogService},
                {provide: PublisherAccountService, useValue: mockPublisherAccountService},
                {provide: Router, useValue: mockRouter},
                {provide: LocalStorageService, useValue: mockLocalStorageService},
                {provide: ReferralService, useValue: mockReferralService},
                {provide: CampaignService, useValue: mockCampaignService},
                {provide: CountryService, useValue: mockCountryService},
                {provide: CryptoService, useValue: mockCryptoService},
                {provide: BankAccountService, useValue: mockBankAccountService},
                {provide: PagesService, useValue: mockPagesService}
            ]
        });
    });

    beforeEach(
        inject([
                SiteService,
                ErrorLogService,
                PublisherAccountService,
                Router,
                LocalStorageService,
                ReferralService,
                CampaignService,
                CountryService,
                CryptoService,
                BankAccountService,
                PagesService
            ],
            (
                siteService: SiteService,
                errorLogService: ErrorLogService,
                publisherAccountService: PublisherAccountService,
                router: Router,
                localStorageService: LocalStorageService,
                referralService: ReferralService,
                campaignService: CampaignService,
                countryService: CountryService,
                cryptoService: CryptoService,
                bankAccountService: BankAccountService,
                pagesService: PagesService
            ) => {
                underTest = new DashboardComponent(
                    siteService,
                    errorLogService,
                    publisherAccountService,
                    router,
                    localStorageService,
                    referralService,
                    campaignService,
                    countryService,
                    cryptoService,
                    bankAccountService,
                    pagesService);
                mockPagesService.pageTitle.next( { title: 'Dashboard' } );
            }));

    it('Method ngOnInit SHOULD call correct methods and not call setCurrentSite WHEN current site id is not empty', () => {
        // given
        const accountSettingsChecking = {'isBankAccountValid': true};
        spyOn(mockErrorLogService, 'commitAvailableErrorLog').and.stub();
        spyOn(underTest, 'initiateCustomNavigationExpansion').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(123);
        spyOn(underTest, 'getLatestCampaign').and.stub();
        spyOn(underTest, 'checkOnboardingStatus').and.stub();
        spyOn(underTest, 'endApplyCampaignTutorial').and.stub();
        spyOn(underTest, 'generateSuperLoginLinks').and.stub();
        spyOn(underTest, 'setReferralMenu').and.stub();
        spyOn(underTest, 'setSuperPointEnabled').and.stub();
        spyOn(underTest, 'setSmartLinkTagEnabled').and.stub();
        spyOn(underTest, 'setInfluencePublisher').and.stub();
        spyOn(underTest, 'getListSite').and.stub();
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(isSingleSignOn);
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(Observable.of(accountSettingsChecking));
        spyOn(mockRouter.events, 'subscribe').and.callFake((callback) => {
            callback();
            return of(null);
        });

        // when
        underTest.ngOnInit();

        // then
        expect(mockErrorLogService.commitAvailableErrorLog).toHaveBeenCalled();
        expect(underTest.initiateCustomNavigationExpansion).toHaveBeenCalled();
        expect(underTest.getLatestCampaign).toHaveBeenCalled();
        expect(underTest.checkOnboardingStatus).toHaveBeenCalled();
        expect(underTest.endApplyCampaignTutorial).toHaveBeenCalled();
        expect(underTest.generateSuperLoginLinks).toHaveBeenCalled();
        expect(underTest.setReferralMenu).toHaveBeenCalled();
        expect(underTest.setSuperPointEnabled).toHaveBeenCalled();
        expect(underTest.setSmartLinkTagEnabled).toHaveBeenCalled();
        expect(underTest.setInfluencePublisher).toHaveBeenCalled();
        expect(underTest.getListSite).toHaveBeenCalled();
        expect(mockLocalStorageService.getBooleanItem).toHaveBeenCalled();
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(mockRouter.events.subscribe).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD call correct methods WHEN current site id is empty', () => {
        // given
        const accountSettingsChecking = {'isBankAccountValid': true};
        const event = new NavigationEnd(1, 'previousUrl', 'currentUrl');
        spyOn(mockErrorLogService, 'commitAvailableErrorLog').and.stub();
        spyOn(underTest, 'initiateCustomNavigationExpansion').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue('');
        spyOn(underTest, 'checkOnboardingStatus').and.stub();
        spyOn(underTest, 'getLatestCampaign').and.stub();
        spyOn(underTest, 'endApplyCampaignTutorial').and.stub();
        spyOn(underTest, 'generateSuperLoginLinks').and.stub();
        spyOn(underTest, 'setReferralMenu').and.stub();
        spyOn(underTest, 'setSuperPointEnabled').and.stub();
        spyOn(underTest, 'setSmartLinkTagEnabled').and.stub();
        spyOn(underTest, 'setInfluencePublisher').and.stub();
        spyOn(underTest, 'getListSite').and.stub();
        spyOn(mockLocalStorageService, 'getBooleanItem').and.returnValue(isSingleSignOn);
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(Observable.of(accountSettingsChecking));
        spyOn(mockRouter.events, 'subscribe').and.callFake((callback) => {
            callback();
            return of(null);
        });

        // when
        underTest.ngOnInit();

        // then
        expect(mockErrorLogService.commitAvailableErrorLog).toHaveBeenCalled();
        expect(underTest.initiateCustomNavigationExpansion).toHaveBeenCalled();
        expect(underTest.checkOnboardingStatus).toHaveBeenCalled();
        expect(underTest.endApplyCampaignTutorial).toHaveBeenCalled();
        expect(underTest.generateSuperLoginLinks).toHaveBeenCalled();
        expect(underTest.setReferralMenu).toHaveBeenCalled();
        expect(underTest.setSuperPointEnabled).toHaveBeenCalled();
        expect(underTest.setSmartLinkTagEnabled).toHaveBeenCalled();
        expect(underTest.setInfluencePublisher).toHaveBeenCalled();
        expect(underTest.getListSite).toHaveBeenCalled();
        expect(mockLocalStorageService.getBooleanItem).toHaveBeenCalled();
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(mockRouter.navigate).not.toHaveBeenCalled();
        expect(underTest.getLatestCampaign).toHaveBeenCalled();
    });

    it( 'Method ngAfterViewChecked SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'detectCurrentPath' ).and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.detectCurrentPath ).toHaveBeenCalled();
    } );

    it( 'Method getLatestCampaigns SHOULD set correct values WHEN called', () => {
        // given
        const campaigns1 = new Campaign(1, 'campaign 1');
        const campaigns2 = new Campaign(2, 'campaign 2');
        const campaigns = [campaigns1, campaigns2];
        spyOn(mockCampaignService, 'getLatestCampaigns' ).and.returnValue( Observable.of( campaigns ) );
        spyOn(mockCampaignService.latestCampaigns, 'next' ).and.stub();

        // when
        underTest.getLatestCampaign();

        // then
        expect(mockCampaignService.getLatestCampaigns).toHaveBeenCalled();
        expect(mockCampaignService.latestCampaigns.next).toHaveBeenCalledWith( campaigns );
    } );

    it('Method detectCurrentPath SHOULD set correct value for currentPath WHEN called', () => {
        // given
        underTest.currentPath = '/dashboard';
        spyOn(underTest, 'addActiveClass').and.stub();
        spyOn(mockPagesService.pageTitle, 'next').and.stub();

        // when
        underTest.detectCurrentPath();

        // then
        expect(mockPagesService.pageTitle.next).toHaveBeenCalledWith('Dashboard');
        expect(underTest.currentPath).toBe('/dashboard');
        expect(underTest.addActiveClass).toHaveBeenCalledWith('dashboard');
    });

    it('Method detectCurrentPath SHOULD set correct value for currentPath WHEN called and currentPath not equal dashboard', () => {
        // given
        underTest.currentPath = '/account-settings/';
        spyOn(underTest, 'addActiveClass').and.stub();
        spyOn(underTest.currentPath, 'includes').and.returnValue(true);

        // when
        underTest.detectCurrentPath();

        // then
        expect(underTest.currentPath).toBe('/account-settings/');
        expect(underTest.addActiveClass).toHaveBeenCalledWith('account-settings');
    } );

    it( 'Method addActiveClass SHOULD not set active class WHEN menuItem is null', () => {
        // given
        const id = menuItemIds.DASHBOARD;
        const menuItem = null;
        spyOn( underTest, 'removeActiveClass' ).and.stub();

        // when
        underTest.addActiveClass( id );

        // then
        expect( menuItem ).toBeNull();
    } );

    it( 'Method removeActiveClass SHOULD remove active class WHEN called', () => {
        // given
        const id = menuItemIds.DASHBOARD;
        const menuItem = document.createElement( 'div' );
        menuItem.id = id;
        document.body.appendChild( menuItem );

        // when
        underTest.removeActiveClass();

        // then
        expect( menuItem.classList.contains( 'active' ) ).toBeFalsy();
    } );

    it('Method accountSettingsChecking SHOULD call method and return correct value WHEN called', () => {
        // given
        const accountSettingsChecking = {'isBankAccountValid': false};
        const isRequired = !accountSettingsChecking.isBankAccountValid;
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(Observable.of(accountSettingsChecking));
        spyOn(mockBankAccountService, 'setBankAccountIsRequired').withArgs(isRequired).and.stub();
        spyOn(mockBankAccountService.bankAccountIsRequired$, 'subscribe').and.callFake((callback) => {
            callback(isRequired);
        });

        // when
        underTest.accountSettingsChecking();

        // then
        expect(mockPublisherAccountService.accountSettingsChecking).toHaveBeenCalled();
        expect(mockBankAccountService.setBankAccountIsRequired).toHaveBeenCalledWith(isRequired);
        expect(mockBankAccountService.bankAccountIsRequired$.subscribe).toHaveBeenCalled();
    });

    it('Method setCurrentSite SHOULD call setCurrentSiteId and set correct other variables WHEN get listSites successfully and sites is not empty', () => {
        // given
        let site1: Site = new Site();
        site1.id = 1;
        site1.name = 'REVIEWING';
        let site2: Site = new Site();
        site2.id = 2;
        site2.name = 'site 2';
        site2.status = 'APPROVED';
        let site3: Site = new Site();
        site3.id = 3;
        site3.name = 'site 3';
        site3.status = 'APPROVED';

        const sites: Site[] = [site1, site2, site3];
        underTest.sites = sites;
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of(sites));
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledTimes(2);
        expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledWith(2);
        expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledWith(3);
        expect(underTest.hasApprovedSite).toBeTruthy();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method setCurrentSite SHOULD not call setCurrentSiteId and set correct other variables WHEN get listSites successfully and sites is empty', () => {
        // given
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.of([]));
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect(mockSiteService.setCurrentSiteId).not.toHaveBeenCalled();
        expect(underTest.hasApprovedSite).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method setCurrentSite SHOULD not call setCurrentSiteId and set correct other variables WHEN get listSites failed', () => {
        // given
        spyOn(mockSiteService, 'listSites').and.returnValue(Observable.throw(new Error));
        spyOn(mockSiteService, 'setCurrentSiteId').and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect(mockSiteService.setCurrentSiteId).not.toHaveBeenCalled();
        expect(underTest.hasApprovedSite).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
    });

    it('Method checkOnboardingStatus SHOULD navigate to join us page WHEN onboarding status is join us', () => {
        // given
        const joinUs: string = 'JOIN_US';
        const nextPage = '/dashboard/welcome-messages/join-us';
        spyOn(mockPublisherAccountService, 'getOnboardingStatus').and.returnValue(Observable.of(joinUs));

        // when
        underTest.checkOnboardingStatus();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([nextPage]);
    });

    it('Method checkOnboardingStatus SHOULD navigate to explore with us page WHEN onboarding status is explore with us', () => {
        // given
        const exploreWithUs: string = 'EXPLORE_WITH_US';
        const nextPage = '/dashboard/welcome-messages/explore-with-us';
        spyOn(mockPublisherAccountService, 'getOnboardingStatus').and.returnValue(Observable.of(exploreWithUs));

        // when
        underTest.checkOnboardingStatus();

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith([nextPage]);
    });

    it('Method generateSuperLoginLinks SHOULD set correct data WHEN API call is successful', () => {
        // given
        const publisherCountryCode = 'SG';
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedCoursesLink = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=courses`;
        const expectedinpageLink = `https://inpage.es/autologin.php?secret=${expectedAes256Secret}`;
        const expectedSuperPointPageLink = `https://superpoint.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&country=sg`;
        const expectedShopBonusPageLink = `https://shop-bonus.accesstrade.global/autologin.php?secret=${expectedAes256Secret}`;
        spyOn(mockPublisherAccountService, 'generateSingleSignOnKey').and.returnValue(Observable.of(expectedAes256Secret));
        spyOn(mockCountryService, 'getPublisherCountryCode').and.returnValue(Observable.of('SG'));
        spyOn(underTest, 'getSuperPointPageLink').and.returnValue('https://superpoint.accesstrade.global/autologin.php?secret=');
        spyOn(underTest, 'getShopBonusPageLink').and.returnValue('https://shop-bonus.accesstrade.global/autologin.php?secret=');
        spyOn(underTest, 'setShopBonusEnabled').and.stub();
        spyOn(mockCountryService.publisherCountryCode, 'next').and.stub();

        // when
        underTest.generateSuperLoginLinks();

        // then
        expect(mockCountryService.publisherCountryCode.next).toHaveBeenCalledWith(publisherCountryCode.toLowerCase());
        expect(underTest.coursesLink).toEqual(expectedCoursesLink);
        expect(underTest.inpageLink).toEqual(expectedinpageLink);
        expect(underTest.superPointPageLink).toEqual(expectedSuperPointPageLink);
        expect(underTest.shopBonusPageLink).toEqual(expectedShopBonusPageLink);
    });

    it('Method setReferralMenu SHOULD call setReferralMenuAndInvitationUrlStatus WHEN findReferralCampaignId return valid campaign ID', () => {
        // given
        const campaignId = 13;
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.of(campaignId));
        spyOn(underTest, 'setReferralMenuAndInvitationUrlStatus').and.stub();

        // when
        underTest.setReferralMenu();

        // then
        expect(underTest.setReferralMenuAndInvitationUrlStatus).toHaveBeenCalled();
        expect(underTest.isReferralMenuEnabled).toBeFalsy();
    });

    it('Method setReferralMenu SHOULD not call setReferralMenuAndInvitationUrlStatus WHEN findReferralCampaignId return default campaign ID', () => {
        // given
        const campaignId = 0;
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.of(campaignId));
        spyOn(underTest, 'setReferralMenuAndInvitationUrlStatus').and.stub();

        // when
        underTest.setReferralMenu();

        // then
        expect(underTest.setReferralMenuAndInvitationUrlStatus).not.toHaveBeenCalled();
        expect(underTest.isReferralMenuEnabled).toBeFalsy();
    });

    it('Method setReferralInvitationUrlStatus SHOULD set isReferralMenuEnabled and isReferralUrlEnabled to false WHEN camapign status is terminated', () => {
        // given
        const terminated: string = 'TERMINATED';
        spyOn(mockCampaignService, 'findCampaignStatus').and.returnValue(Observable.of(terminated));
        const campaignId = 12;

        // when
        underTest.setReferralMenuAndInvitationUrlStatus(campaignId);

        // then
        expect(underTest.isReferralMenuEnabled).toBeFalsy();
        expect(underTest.isReferralUrlEnabled).toBeFalsy();
        expect(mockCampaignService.findCampaignStatus).toHaveBeenCalledWith(campaignId);
    });

    it('Method setReferralInvitationUrlStatus SHOULD set isReferralMenuEnabled and isReferralUrlEnabled to true WHEN camapign status is running', () => {
        // given
        const running: string = 'RUNNING';
        spyOn(mockCampaignService, 'findCampaignStatus').and.returnValue(Observable.of(running));
        const campaignId = 12;

        // when
        underTest.setReferralMenuAndInvitationUrlStatus(campaignId);

        // then
        expect(underTest.isReferralMenuEnabled).toBeTruthy()
        expect(underTest.isReferralUrlEnabled).toBeTruthy();
        expect(mockCampaignService.findCampaignStatus).toHaveBeenCalledWith(campaignId);
    });

    it('Method setReferralInvitationUrlStatus SHOULD set isReferralMenuEnabled to true and isReferralUrlEnabled to false WHEN camapign status is other than runnign and terminated', () => {
        // given
        const paused: string = 'PAUSED';
        spyOn(mockCampaignService, 'findCampaignStatus').and.returnValue(Observable.of(paused));
        const campaignId = 12;

        // when
        underTest.setReferralMenuAndInvitationUrlStatus(campaignId);

        // then
        expect(underTest.isReferralMenuEnabled).toBeTruthy()
        expect(underTest.isReferralUrlEnabled).toBeFalsy();
        expect(mockCampaignService.findCampaignStatus).toHaveBeenCalledWith(campaignId);
    });

    it('Method setSuperPointEnabled SHOULD call set super point enabled WHEN return super point', () => {
        // given
        const expected = true;
        spyOn(mockCountryService, 'isSuperPointEnabled').and.returnValue(Observable.of(expected));

        // when
        underTest.setSuperPointEnabled();

        // then
        expect(underTest.isSuperPointEnabled).toBeTruthy();
    });

    it('Method setSmartLinkTagEnabled SHOULD call getIsSmartLinkTagIsEnabled and set correct value for isSmartLinkTagMenuEnabled WHEN called', () => {
        // given
        const expected = true;
        spyOn(mockPublisherAccountService, 'getIsSmartLinkTagIsEnabled').and.returnValue(Observable.of(expected));

        // when
        underTest.setSmartLinkTagEnabled();

        // then
        expect(underTest.isSmartLinkTagMenuEnabled).toBeTruthy();
    });

    it('Method setInfluencePublisher SHOULD set correct influencer dashboard Url WHEN publisher account exist and account type is influencer', () => {
        // given
        const publisherAccount: any = createPublisherAccount('INFLUENCER');
        const influencerDashboardUrl: string = 'influencerDashboardUrl';
        underTest.isLoading = true;
        spyOn(mockPublisherAccountService, 'getAccount').and.returnValue(Observable.of(publisherAccount));
        spyOn(mockPublisherAccountService, 'setPublisherAccount').withArgs(publisherAccount).and.stub();
        spyOn(underTest, 'generateInfluencerLinkUrl').and.returnValue(influencerDashboardUrl);

        // when
        underTest.setInfluencePublisher();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isInfluencerPublisher).toBeTruthy();
        expect(underTest.influencerDashboardUrl).toBe(influencerDashboardUrl);
        expect(mockPublisherAccountService.setPublisherAccount).toHaveBeenCalledWith(publisherAccount);
    });

    it('Method setInfluencePublisher SHOULD set empty to influencer dashboard Url WHEN publisher account exist and account type is not influencer', () => {
        // given
        const publisherAccount: any = createPublisherAccount('INDIVIDUAL');
        underTest.isLoading = true;
        spyOn(mockPublisherAccountService, 'getAccount').and.returnValue(Observable.of(publisherAccount));
        spyOn(underTest, 'generateInfluencerLinkUrl').and.stub();

        // when
        underTest.setInfluencePublisher();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isInfluencerPublisher).toBeFalsy();
        expect(underTest.influencerDashboardUrl).toBe('');
        expect(underTest.generateInfluencerLinkUrl).not.toHaveBeenCalled();
    });

    it('Method setInfluencePublisher SHOULD set correct values WHEN an error occurred', () => {
        // given
        underTest.isLoading = true;
        underTest.isFailed = false;
        spyOn(mockPublisherAccountService, 'getAccount').and.returnValue(Observable.throw(new Error));
        spyOn(underTest, 'generateInfluencerLinkUrl').and.stub();

        // when
        underTest.setInfluencePublisher();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isFailed).toBeTruthy();
        expect(underTest.influencerDashboardUrl).toBe('');
        expect(underTest.generateInfluencerLinkUrl).not.toHaveBeenCalled();
    });

    it('Method generateInfluencerLinkUrl SHOULD return correct influencer link Url WHEN called', () => {
        // given
        underTest.publisherCountryCode = 'sg';
        spyOn(underTest, 'getInfluencerDashboardUrl').and.returnValue('https://localhost:4200');
        spyOn(underTest, 'generateToken').and.returnValue('encryptToken');

        // when
        const actual = underTest.generateInfluencerLinkUrl();

        // then
        expect(actual).toBe('https://localhost:4200/#/sign-in/single-sign-on?token=encryptToken');
        expect(underTest.generateToken).toHaveBeenCalled();
    });

    it('Method generateToken SHOULD return correct token WHEN called', () => {
        // given
        const encryptedToken = 'encryptedToken';
        underTest.publisherCountryCode = 'sg';
        spyOn(mockLocalStorageService, 'getStringItem').and.returnValue('item');
        spyOn(mockCryptoService, 'encryptAES256').and.returnValue(encryptedToken);

        // when
        const actual = underTest.generateToken();

        // then
        expect(actual).toBe(encryptedToken);
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith(localStorageName.userUid);
        expect(mockLocalStorageService.getStringItem).toHaveBeenCalledWith(localStorageName.secretKey);
    });

    it('Method handleToggleNavigation SHOULD expand navigation and remove scrollable-xs WHEN isTutorialActivated returns true', () => {
        // given
        const asideElement = document.createElement('aside');
        const navElement = document.createElement('nav');
        const scrollableElement = document.createElement('ul');
        document.body.appendChild(asideElement);
        asideElement.appendChild(navElement);
        navElement.appendChild(scrollableElement);
        spyOn(underTest, 'isTutorialActivated').and.returnValue(true);
        spyOn(underTest, 'goToStep').and.stub();

        // when
        underTest.handleToggleNavigation();

        // then
        expect(underTest.isNavigationExpanded).toBeTruthy();
        expect(scrollableElement.classList.contains('scrollable')).toBeFalsy();
        expect(underTest.goToStep).toHaveBeenCalledWith(tutorialStep[tutorialStep.tapCampaigns]);
    });

    function createPublisherAccount(accountType: string): any {
        const individual = new IndividualAccount();
        individual.accountType = accountType;
        individual.socialNetworkAccountId = 'socialNetworkAccountId';
        return individual;
    }
});

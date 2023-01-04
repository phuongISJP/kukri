import { Renderer2 } from "@angular/core";
import { inject, TestBed } from "@angular/core/testing";
import { Router } from '@angular/router';
import { Observable } from "rxjs/Observable";
import { DashboardComponent } from "../../app/dashboard/dashboard.component";
import { localStorageName, OnboardingQuestionProgresses, socialMediaType, notificationStyle, notificationType } from "../../app/shared/constants";
import { Site, Notification } from "../../app/shared/models";
import { LocalStorageService, PublisherAccountService, SiteService, NotificationService } from "../../app/shared/services";
import {MatDialog} from '@angular/material/dialog';
import { of } from "rxjs";

class MockRouter {
    navigate(): void { };
};
class MockRenderer2 {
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

class MockLocalStorageService {
    getBooleanItem( key: string ): boolean {
        return true;
    }
    setBooleanItem( key: string, value: boolean ): void { }
}

class MockNotificationService {
    listNotifications(): Observable<Notification[]> {
        return Observable.of( [] );
    }

    insertViewedNotifications(): Observable<number> {
        return Observable.of( 1 )
    }
}

class MockMatDialog {
    open(): void { };
}

describe('Test DashboardComponent: ', () => {
    let underTest: DashboardComponent;

    let mockSiteService: MockSiteService = new MockSiteService();
    let mockRouter = new MockRouter();
    let mockRenderer2 = new MockRenderer2();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockNotificationService: MockNotificationService = new MockNotificationService();
    const mockMatDialog : MockMatDialog = new MockMatDialog()

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy('navigate')
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Renderer2, useValue: mockRenderer2 },
                { provide: NotificationService, useValue: mockNotificationService },
                { provide: MatDialog, useValue: mockMatDialog },
            ]
        });
    });

    beforeEach( inject( [ SiteService, PublisherAccountService, Router, LocalStorageService, Renderer2, NotificationService, MatDialog ],
        ( siteService: SiteService, publisherAccountService: PublisherAccountService, router: Router, localStorageService: LocalStorageService, renderer2: Renderer2, notificationService : NotificationService, dialog : MatDialog ) => {
            underTest = new DashboardComponent( siteService, publisherAccountService, router, localStorageService, renderer2, notificationService, dialog );
        }));

    it('Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'checkOnboardingQuestionProgress' ).and.stub();
        spyOn( underTest, 'insertChatWidget' ).and.stub();
        spyOn( underTest, 'openNotificationDialog' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.checkOnboardingQuestionProgress ).toHaveBeenCalled();
        expect( underTest.insertChatWidget ).toHaveBeenCalled();
        expect( underTest.openNotificationDialog ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to edit page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size greater than or equal to 1', () => {
        // given
        const site1: Site = createSite( 1, "test1", "url1", socialMediaType.facebook );
        const site2: Site = createSite( 2, "test2", "url2", socialMediaType.facebook );
        const sites = [ site2, site1 ];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue(Observable.of(sites));
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT ) );
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( false );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard/onboarding-question/first-question/edit-account', 2 ] );
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to first question add account page WHEN API onboardingQuestionProgress is SOCIAL_MEDIA_ACCOUNT and sites size is 0', () => {
        // given
        const sites = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( false );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard/onboarding-question/first-question/add-account' ] );
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to second question page WHEN API onboardingQuestionProgress is AFFILIATE_MARKETING_EXPERIENCE', () => {
        // given
        const sites = [];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE ) );
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( false );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard/onboarding-question/second-question' ] );
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to third question page WHEN API onboardingQuestionProgress is CONTACT_INFO', () => {
        // given
        const sites = [];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.CONTACT_INFO ) );
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( false );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [ '/dashboard/onboarding-question/third-question' ] );
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN API onboardingQuestionProgress is FINISH', () => {
        // given
        const site: Site = createSite( 1, "test1", "url1", socialMediaType.facebook );
        const sites = [ site ];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.FINISH ) );
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( false );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        spyOn( underTest, 'setCurrentSite' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).toHaveBeenCalled();
        expect( underTest.setCurrentSite ).toHaveBeenCalledWith( site );
    });

    it('Method checkOnboardingQuestionProgress SHOULD navigate to dashboard page WHEN user is single sign on', () => {
        // given
        const site: Site = createSite( 1, "test1", "url1", socialMediaType.facebook );
        const sites = [ site ];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockPublisherAccountService, 'getOnboardingQuestionProgress' ).and.returnValue( Observable.of( OnboardingQuestionProgresses.CONTACT_INFO ) );
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( true );
        spyOn( underTest, 'saveSingleSignOn' ).and.stub();
        spyOn( underTest, 'setCurrentSite' ).and.stub();

        // when
        underTest.checkOnboardingQuestionProgress();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.saveSingleSignOn ).not.toHaveBeenCalled();
        expect( underTest.setCurrentSite ).toHaveBeenCalledWith( site );
    });

    it( 'Method setCurrentSite SHOULD set correct site number into localStorage WHEN called', () => {
        //given 
        const site1: Site = new Site();
        site1.id = 1;
        site1.name = 'site 1';
        site1.status = 'APPROVED';
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite(site1);

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledTimes( 1 );
    } );

    it( 'Method saveSingleSignOn SHOULD call correct method WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'setBooleanItem' ).and.stub();

        // when
        underTest.saveSingleSignOn();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isSingleSignOn, false );
    } );

    it('Method openNotificationDialog SHOULD set correct data and open dialog WHEN have notifications', () => {
        // given
        const notificationId = 1;
        const notification = createNotification(1, notificationStyle.popup_onece, 'description', notificationType.event, true);
        const notification2 = createNotification(1, notificationStyle.carousel_popup_onece, 'description', notificationType.event, true);
        const popupNotifications = [notification, notification2];
        spyOn(mockNotificationService, "listNotifications").and.returnValue(Observable.of(popupNotifications));

        // given
        underTest.openNotificationDialog();

        // then
        expect(mockNotificationService.listNotifications).toHaveBeenCalled();
    });

    function createNotification( id: number,
                                 style: string,
                                 description: string,
                                 type: string,
                                 isViewed: boolean ) {
        const notification = new Notification();
        notification.style = style;
        notification.id = id;
        notification.description = description;
        notification.type = type;
        notification.isViewed = isViewed;

        return notification;
    }

    function createNotifications(isViewed: boolean): Notification[] {
        const notification1 = createNotification( 1,
            notificationStyle.popup_every_time,
            'description 1',
            notificationType.event,
            isViewed );

        const notification2 = createNotification( 2,
            notificationStyle.default_style,
            'description 2',
            notificationType.event,
            isViewed );

        return [notification1, notification2];
    }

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

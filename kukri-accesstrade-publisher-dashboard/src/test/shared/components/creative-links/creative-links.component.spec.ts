import { TranslateService } from '@ngx-translate/core';
import { inject, TestBed } from '@angular/core/testing';
import { Observable } from "rxjs/Observable";
import {
    CreativeLinksComponent,
    CreativeLinks,
    CreativeService,
    onboardingStatus,
    LocalStorageService,
    PublisherAccountService
} from "../../../../app";
import { Router } from '@angular/router';

export class MockRouter {
    navigate( commands: any[] ): Promise<boolean> {
        return null;
    }
}

class MockPublisherAccountService {
    getOnboardingStatus(): Observable<any> { return null };
    updateOnboardingStatus( key: string ): Observable<boolean> { return null };
}

class MockLocalStorageService {
    getBooleanItem( key: string ): boolean | null {
        return null;
    }
}

class MockTranslateService {
    get: Observable<any> = null;
}

class MockCreativeService {
    isShownGoogleAdsUrls(): Observable<boolean> {
        return null;
    }
}

describe( "CreativeLinksComponent Test", () => {

    let underTest: CreativeLinksComponent;
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCreativeService = new MockCreativeService();
    let mockRouter = new MockRouter();
    const dashboard = '/dashboard';

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [TranslateService, LocalStorageService, PublisherAccountService, CreativeService, Router],
        ( translateService: TranslateService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService,
            creativeService: CreativeService,
            router: Router ) => {
            underTest = new CreativeLinksComponent( translateService, localStorageService, publisherAccountService, creativeService, router );
        }) );

    it( "Method ngOnInit SHOULD set correct values and call correct method WHEN called", () => {
        // given
        underTest.isGetAnAffiliateLinkPopupAllowed = true;
        spyOn( underTest, 'checkGoogleAdsUrlsViewPermission' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isGetAnAffiliateLinkPopupAllowed ).toBe( false );
        expect( underTest.checkGoogleAdsUrlsViewPermission ).toHaveBeenCalled();
    });

    it( "Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const isCopied = true;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, copiedLink );

        // then
        expect( underTest.copiedLink ).toBe( copiedLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    });

    it( "Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, copiedLink );

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
    });


    it( "Method showCopiedSuccessAlert SHOULD set alertTextLinkCopiedSuccessSwitch alert WHEN text link is copied", () => {
        // given
        const isCopied = false;
        const expectedCopiedLink = 'textLink';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', 'affiliateLink',
            expectedCopiedLink, 'imageLink', 'trackingTemplate', 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD call executeTutorialSteps alert WHEN affiliate link is copied and tutorial is activated", () => {
        // given
        underTest.alertAffiliateCopiedSuccessSwitch = false;
        const expected: boolean = true;
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( expected );
        const expectedCopiedLink = 'affiliateLink';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', expectedCopiedLink,
            'textLink', 'imageLink', 'trackingTemplate', 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;
        spyOn( underTest, 'executeTutorialSteps' ).and.stub();

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.executeTutorialSteps ).toHaveBeenCalled();
        expect( mockLocalStorageService.getBooleanItem ).toHaveBeenCalled();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD not call executeTutorialSteps alert WHEN affiliate link is copied and tutorial is not active", () => {
        // given
        underTest.alertAffiliateCopiedSuccessSwitch = false;
        const expected: boolean = false;
        spyOn( mockLocalStorageService, 'getBooleanItem' ).and.returnValue( expected );
        const expectedCopiedLink = 'affiliateLink';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', expectedCopiedLink,
            'textLink', 'imageLink', 'trackingTemplate', 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;
        spyOn( underTest, 'executeTutorialSteps' ).and.stub();

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.executeTutorialSteps ).not.toHaveBeenCalled();
        expect( mockLocalStorageService.getBooleanItem ).toHaveBeenCalled();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD set alertBannerCopiedSuccessSwitch alert WHEN image link is copied", () => {
        // given
        const isCopied = false;
        const expectedCopiedLink = 'imageLink';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', 'affiliateLink',
            'textLink', expectedCopiedLink, 'trackingTemplate', 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD set alertTrackingTemplateCopiedSuccessSwitch alert WHEN tracking template is copied", () => {
        // given
        const isCopied = false;
        const expectedCopiedLink = 'trackingTemplate';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', 'affiliateLink',
            'textLink', 'imageLink', expectedCopiedLink, 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD set alertFinalUrlCopiedSuccessSwitch alert WHEN final url is copied", () => {
        // given
        const isCopied = false;
        const expectedCopiedLink = 'finalUrl';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', 'affiliateLink',
            'textLink', 'imageLink', 'trackingTemplate', expectedCopiedLink );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method executeTutorialSteps SHOULD call endCampaignTutorial WHEN currentOnboardingStatus status is affiliate link retrieved", () => {
        // given
        underTest.alertAffiliateCopiedSuccessSwitch = false;
        const expectedOnboardingStatus = onboardingStatus.affiliateLinkRetrieved;
        spyOn( mockPublisherAccountService, 'getOnboardingStatus' ).and.returnValue( Observable.of( expectedOnboardingStatus ) );
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();

        // when
        underTest.executeTutorialSteps();

        // then
        expect( mockPublisherAccountService.getOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( underTest.updateOnboardingStatus ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeTruthy();
    });

    it( "Method executeTutorialSteps SHOULD call updateOnboardingStatus WHEN currentOnboardingStatus status is not affiliate link retrieved", () => {
        // given
        const expectedOnboardingStatus = onboardingStatus.getAffiliateLink;
        spyOn( mockPublisherAccountService, 'getOnboardingStatus' ).and.returnValue( Observable.of( expectedOnboardingStatus ) );
        spyOn( underTest, 'updateOnboardingStatus' ).and.stub();
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();

        // when
        underTest.executeTutorialSteps();

        // then
        expect( mockPublisherAccountService.getOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.updateOnboardingStatus ).toHaveBeenCalled();
        expect( underTest.endApplyCampaignTutorial ).not.toHaveBeenCalled();
    });

    it( "Method updateOnboardingStatus SHOULD show first affiliation message and set alertAffiliateCopiedSuccessSwitch WHEN status updated sucessfully", () => {
        // given
        const isStatusUpdated = true;
        const status = onboardingStatus.getAffiliateLink;
        underTest.alertAffiliateCopiedSuccessSwitch = false;
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( Observable.of( isStatusUpdated ) );
        spyOn( underTest, 'showFirstAffiliateLinkMessage' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.updateOnboardingStatus( status );

        // then
        expect( underTest.isLoading ).toBeFalsy()
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeTruthy()
        expect( underTest.showFirstAffiliateLinkMessage ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    });

    it( "Method updateOnboardingStatus SHOULD call showCopiedFailedAlert WHEN status not updated sucessfully", () => {
        // given
        const status = onboardingStatus.getAffiliateLink;
        underTest.alertAffiliateCopiedSuccessSwitch = false;
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'showFirstAffiliateLinkMessage' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.updateOnboardingStatus( status );

        // then
        expect( underTest.isLoading ).toBeFalsy()
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeFalsy()
        expect( underTest.showFirstAffiliateLinkMessage ).not.toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
    });

    it( "Method handleGetAnAffiliateLinkPopupResult SHOULD call endApplyCampaignTutorial and navigate to dashboard WHEN called", () => {
        // given
        const isConfirmed = true;
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();

        // when
        underTest.handleGetAnAffiliateLinkPopupResult( isConfirmed );

        // then
        expect( underTest.isGetAnAffiliateLinkPopupAllowed ).toBeFalsy()
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [dashboard] );
    });

    it( "Method checkGoogleAdsUrlsViewPermission SHOULD call correct method and set correct value WHEN called", () => {
        // given
        underTest.isShownGoogleAdsUrls = false;
        spyOn( mockCreativeService, 'isShownGoogleAdsUrls' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.checkGoogleAdsUrlsViewPermission();

        // then
        expect( mockCreativeService.isShownGoogleAdsUrls ).toHaveBeenCalled();
        expect( underTest.isShownGoogleAdsUrls ).toBeTruthy();
    });
});
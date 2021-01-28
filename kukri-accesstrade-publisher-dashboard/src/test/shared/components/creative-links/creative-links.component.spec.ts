import { TranslateService } from '@ngx-translate/core';
import { inject, TestBed } from '@angular/core/testing';
import { Observable } from "rxjs/Observable";
import { CreativeLinksComponent, CreativeLinks } from "../../../../app";

class MockTranslateService {
    get: Observable<any> = null;
}

describe( "CreativeLinksComponent Test", () => {

    let underTest: CreativeLinksComponent;
    const mockTranslateService = new MockTranslateService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: TranslateService, useValue: mockTranslateService }
            ]
        } );
    } );

    beforeEach( inject( [TranslateService],
        ( translateService: TranslateService ) => {
            underTest = new CreativeLinksComponent( translateService );
        }) );

    it( "Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const isCopied = true;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect( underTest.copiedLink ).toBe( copiedLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    } );

    it( "Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
    } );


    it( "Method showCopiedSuccessAlert SHOULD set alertTextLinkCopiedSuccessSwitch alert WHEN textlink is copied", () => {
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

    it( "Method showCopiedSuccessAlert SHOULD set alertAffiliateCopiedSuccessSwitch alert WHEN affiliateLink is copied", () => {
        // given
        const isCopied = false;
        const expectedCopiedLink = 'affiliateLink';
        const creativeLink: CreativeLinks = new CreativeLinks( 'title', expectedCopiedLink,
            'textLink', 'imageLink', 'trackingTemplate', 'finalUrl' );
        underTest.copiedLink = expectedCopiedLink;
        underTest.creativeLink = creativeLink;

        // when
        underTest.showCopiedSuccessAlert();

        // then
        expect( underTest.alertAffiliateCopiedSuccessSwitch ).toBeTruthy();
        expect( underTest.alertTextLinkCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertBannerCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertTrackingTemplateCopiedSuccessSwitch ).toBeFalsy();
        expect( underTest.alertFinalUrlCopiedSuccessSwitch ).toBeFalsy();
    });

    it( "Method showCopiedSuccessAlert SHOULD set alertBannerCopiedSuccessSwitch alert WHEN imageLink is copied", () => {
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

    it( "Method showCopiedSuccessAlert SHOULD set alertTrackingTemplateCopiedSuccessSwitch alert WHEN trackingTemplate is copied", () => {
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

    it( "Method showCopiedSuccessAlert SHOULD set alertFinalUrlCopiedSuccessSwitch alert WHEN finalUrl is copied", () => {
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
} );
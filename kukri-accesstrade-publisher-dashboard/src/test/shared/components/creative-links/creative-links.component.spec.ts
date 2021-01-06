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

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect( underTest.copiedLink ).toBe( copiedLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
    } );

    it( "Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const copiedLink = 'copiedLink';
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy(isCopied, copiedLink);

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
    } );


    it( "Method showCopiedSuccessAlert SHOULD set correct alert WHEN link is copied", () => {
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
    } );
} );
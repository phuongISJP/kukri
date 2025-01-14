import { inject, TestBed } from '@angular/core/testing';
import {
    AlertsService,
    CreativeLinksComponent,
    CustomCreative,
    LocalizationService,
    SubId
} from "../../../../app";

import { NgNavigatorShareService } from 'ng-navigator-share';

class MockNgNavigatorShareService {
    canShare() { };
    share(): Promise<any> {
        return new Promise( () => { } );
    }
}

class MockAlertsService {
    showSuccess( param: any ) {
        return;
    }

    showError() {
    }
}

describe( "CreativeLinksComponent Test", () => {

    let underTest: CreativeLinksComponent;
    const mockNgNavigatorShareService = new MockNgNavigatorShareService();
    const mockAlertsService = new MockAlertsService();
    const mockLocalizationService = jasmine.createSpyObj( 'LocalizationService', [ 'localize' ] );
    
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: NgNavigatorShareService, useValue: mockNgNavigatorShareService },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        } );
    } );

    beforeEach( inject( [NgNavigatorShareService, AlertsService, LocalizationService],
        ( ngNavigatorShareService: NgNavigatorShareService,
          alertsService: AlertsService,
          localizationService: LocalizationService
        ) => {
            underTest = new CreativeLinksComponent( ngNavigatorShareService, alertsService, localizationService );
        } ) );
    
    it( 'Method onCopyAffiliateLink SHOULD call correct method WHEN copied successfully', () => {
        // given
        const isCopied = true;
        const affiliateLink = 'affiliateLink';
        const mockEvent = { isCopied, affiliateLink };
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
    
        // when
        underTest.onCopyAffiliateLink( mockEvent );
    
        // then
        expect( underTest.copiedLink ).toBe( mockEvent.affiliateLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    } );
    
    it( 'Method onCopyAffiliateLink SHOULD call correct method WHEN not copied successfully', () => {
        // given
        const isCopied = false;
        const affiliateLink = 'affiliateLink';
        const mockEvent = { isCopied, affiliateLink };
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
    
        // when
        underTest.onCopyAffiliateLink( mockEvent );
    
        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
    } );

    it( "Method onCopy SHOULD call correct method WHEN copied successfully", () => {
        // given
        const isCopied = true;
        const affiliateLink = 'affiliateLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, affiliateLink );

        // then
        expect( underTest.copiedLink ).toBe( affiliateLink );
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
    } );

    it( "Method onCopy SHOULD call correct method WHEN not copied successfully", () => {
        // given
        const isCopied = false;
        const affiliateLink = 'affiliateLink';
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();

        // when
        underTest.onCopy( isCopied, affiliateLink );

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
    } );
    
    it( "Method showCopiedSuccessAlert SHOULD show alert success WHEN text link is copied", () => {
        // given
        underTest.subIds = [
            new SubId( 'subId1', '1' ),
            new SubId( 'subId2', '2' )
        ];
        const subIdsString = 'subId1=1&subId2=2';
        underTest.customCreative = new CustomCreative();
        underTest.customCreative.affiliateLink = 'http://affiliateLink.com';
        const expectedCopiedLink = underTest.customCreative.affiliateLink + '?' + subIdsString;
        const customCreative = new CustomCreative();
        underTest.copiedLink = expectedCopiedLink;
        customCreative.affiliateLink = 'affiliateLink';
        customCreative.textLink = expectedCopiedLink;
        underTest.customCreative = customCreative;
        spyOn( mockAlertsService, 'showSuccess' ).and.stub();

        // when
        underTest.showCopiedSuccessAlert();
    
        // then
        expect( mockAlertsService.showSuccess ).toHaveBeenCalled();
    } );
    
    it( 'Method share SHOULD call service correctly WHEN canShare is true', () => {
        // given
        spyOn( mockNgNavigatorShareService, 'canShare' ).and.returnValue( true );
        spyOn( mockNgNavigatorShareService, 'share' ).and.returnValue( Promise.resolve( "UNKNOWN" ) );
    
        // when
        underTest.share( 'shorterUrl' );
    
        // then
        expect( mockNgNavigatorShareService.share ).toHaveBeenCalledWith( {
            title: '',
            url: 'shorterUrl',
            files: []
        } );
    } );
    
    it( 'Method share SHOULD not share WHEN canShare is false', () => {
        // given
        spyOn( mockNgNavigatorShareService, 'canShare' ).and.returnValue( false );
        spyOn( mockNgNavigatorShareService, 'share' ).and.stub();
    
        // when
        underTest.share( 'shorterUrl' );
    
        // then
        expect( mockNgNavigatorShareService.share ).not.toHaveBeenCalled(  );
    } );
});

import { inject, TestBed } from "@angular/core/testing";
import { SiteService } from "../../../../app/shared/services/account-settings/site.service";
import { SmartLinkTagComponent } from "../../../../app/dashboard/sites/smart-link-tag/smart-link-tag.component";
import { PublisherAccountService } from "../../../../app/shared/services/account-settings/publisher-account.service";
import { Observable, of } from 'rxjs';
import { SmartLinkTagKeyDetailsModel } from "../../../../app/shared/models/smart-link-tag/smart-link-tag.model";

class MockSiteService {
    getSmartLinkTagKey(): Observable<boolean> {
        return of( true );
    }

    getCurrentSiteId() {
    }
}

class MockPublisherAccountService {
    getIsSmartLinkTagIsEnabled() {

    }
}

describe( 'Smart Link Tag Component Test: ', () => {
    let underTest: SmartLinkTagComponent;
    let mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    let mockSiteService: MockSiteService = new MockSiteService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
            ]
        } );
    } );
    beforeEach( inject( [SiteService, PublisherAccountService],
        ( siteService: SiteService,
          publisherAccountService: PublisherAccountService ) => {
            underTest = new SmartLinkTagComponent( siteService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD load all needed data WHEN current publisher has enabled smart link tag', () => {
        // given
        const expectedCurrentSiteId = 123;
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( expectedCurrentSiteId );
        spyOn( mockPublisherAccountService, "getIsSmartLinkTagIsEnabled" ).and.returnValue( of( true ) );

        let expectedSmartLinkTagKey: SmartLinkTagKeyDetailsModel = new SmartLinkTagKeyDetailsModel();
        expectedSmartLinkTagKey.key = "ASDFASDFSD123";
        expectedSmartLinkTagKey.url = "https://script-staging.accesstrade.co.id/slt.js";
        spyOn( mockSiteService, "getSmartLinkTagKey" ).and.returnValue( of( expectedSmartLinkTagKey ) );

        const expectedScript = "<script></script>";
        spyOn( underTest, "createScript" ).and.returnValue( expectedScript );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isSmartLinkTagEnabled ).toBeTruthy();
        expect( underTest.currentSiteId ).toEqual( expectedCurrentSiteId );
        expect( underTest.currentSmartLinkTagKeyDetails ).toEqual( expectedSmartLinkTagKey );
        expect( underTest.generatedScript ).toEqual( expectedScript );
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockPublisherAccountService.getIsSmartLinkTagIsEnabled ).toHaveBeenCalled();
        expect( mockSiteService.getSmartLinkTagKey ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD load all needed data WHEN current publisher has enabled smart link tag but getting smart link tag key got error', () => {
        // given
        const expectedCurrentSiteId = 123;
        spyOn( mockSiteService, "getCurrentSiteId" ).and.returnValue( expectedCurrentSiteId );
        spyOn( mockPublisherAccountService, "getIsSmartLinkTagIsEnabled" ).and.returnValue( of( true ) );

        let expectedSmartLinkTagKey: SmartLinkTagKeyDetailsModel = new SmartLinkTagKeyDetailsModel();
        spyOn( mockSiteService, "getSmartLinkTagKey" ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        spyOn( underTest, "createScript" ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isSmartLinkTagEnabled ).toBeTruthy();
        expect( underTest.currentSiteId ).toEqual( expectedCurrentSiteId );
        expect( underTest.currentSmartLinkTagKeyDetails ).toEqual( expectedSmartLinkTagKey );
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockPublisherAccountService.getIsSmartLinkTagIsEnabled ).toHaveBeenCalled();
        expect( mockSiteService.getSmartLinkTagKey ).toHaveBeenCalled();
        expect( underTest.createScript ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getSmartLinkTagKey and createScript WHEN current publisher has not enabled smart link tag', () => {
        // given
        spyOn( mockSiteService, "getCurrentSiteId" ).and.stub();
        spyOn( mockPublisherAccountService, "getIsSmartLinkTagIsEnabled" ).and.returnValue( of( false ) );

        spyOn( mockSiteService, "getSmartLinkTagKey" ).and.stub();
        spyOn( underTest, "createScript" ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isSmartLinkTagEnabled ).toBeFalsy();
        expect( underTest.currentSiteId ).toBeUndefined();
        expect( underTest.currentSmartLinkTagKeyDetails.key ).toBeUndefined();
        expect( underTest.currentSmartLinkTagKeyDetails.url ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockPublisherAccountService.getIsSmartLinkTagIsEnabled ).toHaveBeenCalled();
        expect( mockSiteService.getSmartLinkTagKey ).not.toHaveBeenCalled();
        expect( underTest.createScript ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD not call getSmartLinkTagKey and createScript WHEN getIsSmartLinkTagIsEnabled throw error', () => {
        // given
        spyOn( mockSiteService, "getCurrentSiteId" ).and.stub();
        spyOn( mockPublisherAccountService, "getIsSmartLinkTagIsEnabled" ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        spyOn( mockSiteService, "getSmartLinkTagKey" ).and.stub();
        spyOn( underTest, "createScript" ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isSmartLinkTagEnabled ).toBeFalsy();
        expect( underTest.currentSiteId ).toBeUndefined();
        expect( underTest.currentSmartLinkTagKeyDetails.key ).toBeUndefined();
        expect( underTest.currentSmartLinkTagKeyDetails.url ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockPublisherAccountService.getIsSmartLinkTagIsEnabled ).toHaveBeenCalled();
        expect( mockSiteService.getSmartLinkTagKey ).not.toHaveBeenCalled();
        expect( underTest.createScript ).not.toHaveBeenCalled();
    } );
} );
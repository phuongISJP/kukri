import { inject, TestBed } from '@angular/core/testing';
import { Observable, throwError } from 'rxjs';
import {
    ProductFeedTabComponent
} from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/product-feed-tab';
import { Campaign, ProductFeed } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { MatDialog } from '@angular/material/dialog';
import { of } from "rxjs";

class MockCreativeService {
    getProductFeedUrl( siteId: number, campaignId: number ): Observable<ProductFeed> {
        return null;
    }
    getProductFeeds( siteId: number, campaignId: number ): Observable<ProductFeed> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'ProductFeedTabComponent Test', () => {
    let underTest: ProductFeedTabComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const mockDialog = jasmine.createSpyObj( 'MatDialog', ['open'] );
    const campaignId: number = 111;
    const siteId: number = 2222;

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: MatDialog, useValue: mockDialog }
            ]
        } );
    } );

    beforeEach(inject([CreativeService, SiteService, MatDialog],
            (creativeService: CreativeService,
             siteService: SiteService,
             dialog: MatDialog) => {
                underTest = new ProductFeedTabComponent(
                    creativeService,
                    siteService,
                    dialog
                );
            }
        )
    );

    it('Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        underTest.campaign = new Campaign( campaignId, '' );
        const error: Error = new Error();
        spyOn( mockCreativeService, 'getProductFeeds' ).and.returnValue( throwError( () =>  error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCreativeService.getProductFeeds ).toHaveBeenCalledWith( mockSiteService.getCurrentSiteId(), campaignId );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
        // given
        const productFeeds: ProductFeed[] = [new ProductFeed(), new ProductFeed()];
        underTest.campaign = new Campaign( campaignId, '' );
        spyOn( mockCreativeService, 'getProductFeeds' ).and.returnValue( of( productFeeds ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.productFeeds ).toBe( productFeeds );
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCreativeService.getProductFeeds ).toHaveBeenCalledWith( mockSiteService.getCurrentSiteId(), campaignId );
    } );

    it('Method onCopyLink SHOULD set correct data WHEN given true', () => {
        // when
        underTest.onCopyLink( true );

        // then
        expect( underTest.alertCopiedSwitch ).toBeTruthy();
    } );

    it('Method onCopyLink SHOULD do nothing WHEN given false', () => {
        // when
        underTest.onCopyLink( false );

        // then
        expect( underTest.alertCopiedSwitch ).toBeFalsy();
    } );

    it( 'Method openDetail SHOULD open dialog WHEN called', () => {
        // given
        const productFeed: ProductFeed = new ProductFeed();

        // when
        underTest.openDetail( productFeed );

        // then
        expect( mockDialog.open ).toHaveBeenCalled();
    } );
} );

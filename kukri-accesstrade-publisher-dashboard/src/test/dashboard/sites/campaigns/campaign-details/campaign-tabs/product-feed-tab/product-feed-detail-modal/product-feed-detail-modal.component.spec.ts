import { inject, TestBed } from '@angular/core/testing';
import { ProductFeed } from 'src/app/shared/models';
import { AlertsService, LocalizationService } from 'src/app/shared/services';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
    ProductFeedDetailModalComponent
} from '../../../../../../../../app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/product-feed-tab/product-feed-detail-modal/product-feed-detail-modal.component';
import { DomSanitizer } from '@angular/platform-browser';
import { Clipboard } from '@angular/cdk/clipboard';

class MockAlertsService {
    showSuccessSimple(): boolean {
        return true;
    }
}

class MockLocalizationService {
    localize(): void {
    }
}

class MockClipboard {
    copy() {
    }
}

describe( 'ProductFeedDetailModalComponent Test', () => {
    let underTest: ProductFeedDetailModalComponent;
    const mockLocalizationService = new MockLocalizationService();
    const mockAlertsService = new MockAlertsService();
    const mockData = new ProductFeed();
    const mockClipboard = new MockClipboard();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: Clipboard, useValue: mockClipboard },
                { provide: DomSanitizer, useClass: DomSanitizer }
            ]
        } );
    } );

    beforeEach( inject( [MAT_DIALOG_DATA, LocalizationService, AlertsService, Clipboard, DomSanitizer],
            (
                data: ProductFeed,
                localizationService: LocalizationService,
                alertsService: AlertsService,
                clipboard: Clipboard,
                sanitizer: DomSanitizer
            ) => {
                underTest = new ProductFeedDetailModalComponent( data, alertsService, localizationService, clipboard, sanitizer );
                underTest.data = new ProductFeed();
            }
        )
    );

    it( 'Method onCopyLink SHOULD show alert success WHEN copy link success', () => {
        // given
        underTest.data = new ProductFeed();
        underTest.data.baseUrl = 'url';
        const localize = 'Link copied';
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( localize );
        spyOn( mockAlertsService, 'showSuccessSimple' ).and.returnValue( true );

        // when
        underTest.onCopyLink();

        // then
        expect( mockLocalizationService.localize ).toHaveBeenCalledWith( 'Link copied' );
    } );

    it( 'Method download SHOULD redirect to download link WHEN called', () => {
        // given
        underTest.data = new ProductFeed();
        const url = 'url';
        spyOn( window, 'open' ).and.stub();

        // when
        underTest.download( url );

        // then
        expect( window.open ).toHaveBeenCalledWith( url, '_blank' );
    } );
} );

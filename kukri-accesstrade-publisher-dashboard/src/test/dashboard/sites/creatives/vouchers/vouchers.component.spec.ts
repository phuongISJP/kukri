import {
    CampaignService,
    FileService,
    GoogleChartsService,
    ItemGroup,
    LocalizationService,
    localStorageName,
    PagesService,
    Promo,
    PromoCategory,
    promoCSVColumnNames,
    SiteService,
    VoucherConditions,
    VoucherService
} from '../../../../../app';
import {
    VouchersComponent
} from '../../../../../app/dashboard/sites/creatives/vouchers/vouchers.component';
import { inject, TestBed } from '@angular/core/testing';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { DatePipe } from "@angular/common";
import { Clipboard } from "@angular/cdk/clipboard";
import { TranslateService } from "@ngx-translate/core";

class MockCampaignService {

    getCampaignsAvailableForPromos( siteId: number ): Observable<ItemGroup[]> {
        return null;
    }
}

class MockLocalizationService {
    localize( message: string ): string {
        return "";
    }
}

class MockFileService {
    downloadCSVFile( data: ( string[][] | {} ), fileName: string ): void { }
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockNgNavigatorShareService {
    canShare(): boolean { return false };
    share(): Promise<any> {
        return new Promise(() => { } );
    }
};

class MockVoucherService {
    getPromoCategories( conditions: VoucherConditions ): Observable<PromoCategory> {
        return null;
    }

    getPromos( siteId: number, conditions: VoucherConditions, promoCategory: string, size: number, startIndex: number ): Observable<Promo> {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth() {
    }
}


class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockTranslateService {

}

class MockDatePipe {
}

class MockClipboard {
}

describe( 'VouchersComponent Test: ', () => {
    let underTest: VouchersComponent;
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    const mockFileService: MockFileService = new MockFileService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockNgNavigatorShareService: MockNgNavigatorShareService = new MockNgNavigatorShareService();
    const mockVoucherService: MockVoucherService = new MockVoucherService();
    const mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
    const mockPagesService = new MockPagesService();
    const mockTranslateService = new MockTranslateService();
    const mockDatePipe = new MockDatePipe();
    const mockClipboard = new MockClipboard()

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: VoucherService, useValue: mockVoucherService },
                { provide: NgNavigatorShareService, useValue: mockNgNavigatorShareService },
                { provide: FileService, useValue: mockFileService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: PagesService, useValue: mockPagesService},
                { provide: TranslateService, useValue: mockTranslateService},
                { provide: DatePipe, useValue: mockDatePipe},
                { provide: Clipboard, useValue: mockClipboard}
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, SiteService, VoucherService, NgNavigatorShareService, FileService, LocalizationService, GoogleChartsService, PagesService, TranslateService, DatePipe, Clipboard],
        ( campaignService: CampaignService,
          siteService: SiteService,
          voucherService: VoucherService,
          ngNavigatorShareService: NgNavigatorShareService,
          fileService: FileService,
          localizationService: LocalizationService,
          googleChartsService: GoogleChartsService,
          pagesService: PagesService,
          translateService: TranslateService,
          datePipe: DatePipe,
          clipboard: Clipboard
        ) => {
            underTest = new VouchersComponent( campaignService,
                siteService,
                voucherService,
                ngNavigatorShareService,
                fileService,
                localizationService,
                googleChartsService,
                pagesService,
                translateService,
                datePipe,
                clipboard
            );
            mockPagesService.pageTitle.next( 'Vouchers' );
        } ) );

    it( 'Method ngOnInit SHOULD load all data WHEN called', () => {
        // given
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "loadConditions" ).withArgs( localStorageName.voucher ).and.stub();
        spyOn( underTest, "loadCampaigns" ).and.stub();
        spyOn( underTest, "loadPromoCategories" ).and.stub();
        spyOn( underTest, "loadPromos" ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.loadConditions ).toHaveBeenCalledWith( localStorageName.voucher );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.loadPromoCategories ).toHaveBeenCalled();
        expect( underTest.loadPromos ).toHaveBeenCalled();
    } );

    it( 'Method initConditions SHOULD init conditions WHEN called', () => {
        // given
        underTest.conditions = null;
        const conditions = new VoucherConditions();
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( of( true ) );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( conditions );
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaign for selector WHEN called', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'getCampaignsAvailableForPromos' ).and.returnValue( of( campaigns ) );

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.getCampaignsAvailableForPromos ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toEqual( campaigns );
    } );

    it( 'Method loadPromoCategories SHOULD load promo categories WHEN called', () => {
        // given
        const promoCategories: PromoCategory[] = [new PromoCategory( 'cat1', 1 )];
        spyOn( mockVoucherService, 'getPromoCategories' ).and.returnValue( of( promoCategories ) );

        // when
        underTest.loadPromoCategories();

        // then
        expect( mockVoucherService.getPromoCategories ).toHaveBeenCalled();
        expect( underTest.promoCategories ).toEqual( promoCategories );
    } );

    it( 'Method loadPromos SHOULD load promos WHEN called', () => {
        // given
        underTest.promos = [new Promo( 1, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )]
        const promos: Promo[] = [new Promo( 2, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )];
        spyOn( mockVoucherService, 'getPromos' ).and.returnValue( of( promos ) );

        // when
        underTest.loadPromos();

        // then
        expect( mockVoucherService.getPromos ).toHaveBeenCalled();
        expect( underTest.promos ).toEqual( promos );
    } );

    it( 'Method loadMorePromos SHOULD load promos WHEN called', () => {
        // given
        underTest.promos = [new Promo( 1, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )]
        const promos: Promo[] = [new Promo( 2, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )];
        const expected = [new Promo( 1, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) ),
            new Promo( 2, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )];
        spyOn( mockVoucherService, 'getPromos' ).and.returnValue( of( promos ) );

        // when
        underTest.loadMorePromos();

        // then
        expect( mockVoucherService.getPromos ).toHaveBeenCalled();
        expect( underTest.promos ).toEqual( expected );
    } );

    it( 'Method search SHOULD reset data search WHEN called', () => {
        // given
        underTest.conditions = new VoucherConditions();
        spyOn( underTest, 'loadPromoCategories' ).and.stub();
        spyOn( underTest, 'loadPromos' ).and.stub();

        // when
        underTest.search();

        // then
        expect( underTest.loadPromoCategories ).toHaveBeenCalled();
        expect( underTest.loadPromos ).toHaveBeenCalled();
    } );

    it( 'Method changeTab SHOULD tab changed WHEN called', () => {
        // given
        underTest.startIndex = 2;
        underTest.selectedPromoCategory = "CAT1";
        const promos: Promo[] = [new Promo( 1, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( 2021, 9, 20, 1, 0, 0 ), new Date( 2021, 9, 20, 5, 0, 0 ) )];
        spyOn( mockVoucherService, 'getPromos' ).and.returnValue( of( promos ) );

        // when
        underTest.changeTab( "CAT2" );

        // then
        expect( underTest.startIndex ).toEqual( 1 );
        expect( underTest.selectedPromoCategory ).toEqual( "CAT2" );
        expect( underTest.promos ).toEqual( promos );
        expect( mockVoucherService.getPromos ).toHaveBeenCalled();
    } );

    it( 'Method share SHOULD call service correctly WHEN called', () => {
        // given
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

    it( 'Method exportCSVFile SHOULD export data WHEN called', () => {
        // given
        const promos: Promo[] = [new Promo( 1, "imageUrl", "campaignName", "affiliateLink", [], "title", "description", "code", 3, new Date( '2021-09-20T01:00:00' ), new Date( '2021-09-20T05:00:00' ) )];
        let exportData: string[][] = [];
        exportData.push( promoCSVColumnNames );
        exportData.push( ["1", "campaignName", "imageUrl", "affiliateLink", "", "title", "description", "code", new Date( '2021-09-20T01:00:00' ).toString(), new Date( '2021-09-20T05:00:00' ).toString()] );
        spyOn( mockVoucherService, 'getPromos' ).and.returnValue( of( promos ) );
        spyOn( mockFileService, 'downloadCSVFile' ).and.stub();
        spyOn( mockLocalizationService, 'localize' ).withArgs( 'Image Url' ).and.returnValue( 'Image Url' )
            .withArgs( 'Campaign Id' ).and.returnValue( 'Campaign Id' )
            .withArgs( 'Campaign Name' ).and.returnValue( 'Campaign Name' )
            .withArgs( 'Affiliate Link' ).and.returnValue( 'Affiliate Link' )
            .withArgs( 'Categories Name' ).and.returnValue( 'Categories Name' )
            .withArgs( 'Title' ).and.returnValue( 'Title' )
            .withArgs( 'Description' ).and.returnValue( 'Description' )
            .withArgs( 'Code' ).and.returnValue( 'Code' )
            .withArgs( 'Start Date' ).and.returnValue( 'Start Date' )
            .withArgs( 'End Date' ).and.returnValue( 'End Date' )
        spyOn( underTest, 'getCurrentDate' ).and.returnValue( "2021-09-21" );

        // when
        underTest.exportCSVFile();

        // then
        expect( mockFileService.downloadCSVFile ).toHaveBeenCalledWith( exportData, "Promo_List_2021-09-21" );
    } );
} );

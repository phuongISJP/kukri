import { inject, TestBed } from "@angular/core/testing";
import { ItemGroup, Item } from '../../../../../app/shared/models/common';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Observable, of, throwError } from "rxjs";
import { ConversionReportComponent } from "../../../../../app/dashboard/sites/reports/conversion-report/conversion-report.component";
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReferralService,
    ReportService,
    SiteService
} from "../../../../../app/shared/services";
import {
    ConversionProduct,
    ConversionReport,
    ConversionReportConditions,
    ConversionReportDetails
} from "../../../../../app/shared/models/reports";
import { AuthService, CampaignSummary, conversionStatus, ConversionSummary, defaultPeriodForDailyReport, Email, ItemValuesPipe, localStorageName, periodBase, PopupConfiguration } from "../../../../../app/shared/";
import { Response, ResponseOptions } from "@angular/http";
import { MatDialog } from '@angular/material/dialog';

class MockCreativeService {

}

class MockCampaignService {

    listAffiliatedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return null;
    }
}

class MockDateRangePickerService {
}

class MockMomentService {

    formatMonth() {

    }

    formatDate() {

    }

    getStartDateOfMonth() {

    }

    getEndDateOfMonthByGivenDate() {

    }
    getDateDaysBefore() {
    }

    getDateToday() {
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth() {
    }
}

class MockReportService {

    getConversionReport() {
    }

    getConversionCampaignSummaryReport() {
    }

    getConversionSummary() {
    }

    getConversionProducts() {
    }

    requestConversionReportForAsyncExport() {
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {} ): Observable<string> {
        return Observable.of( "" );
    }
};

class MockFileService {

}

class MockCountryService {
    isPendingFormerchantPayment(){}
}

class MockSiteService {

    getCurrentSiteId() {
    }
}

class MockReferralService {
    findReferralCampaignId(): Observable<any> {
        return null;
    }
}

class MockActivatedRoute {

}

class MockPublisherAccountService{
    getCurrency(): Observable<string> {
        return null;
    }
    isAccountActivated(): Observable<boolean> {
        return Observable.of( false );
    }

    getEmail(): Observable<String> {
        return Observable.of( "" );
    }
}

class MockRouter {
    
}

class MockAuthService {
    resendActivationLinkByEmail( email:Email ) : Observable<number> {
        return Observable.of( null );
    }
};

class MockItemValuesPipe {
    transform(items: Item[], separator: string): string {
        return items.map( function( item: Item ) {
            return item.value.toString();
        }).join( separator );
    }
};

describe( 'Test ConversionReportComponent: ', () => {
    let underTest: ConversionReportComponent;
    let mockCreativeService: MockCreativeService = new MockCreativeService();
    let mockCampaignService: MockCampaignService = new MockCampaignService();
    let mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    let mockMomentService: MockMomentService = new MockMomentService();
    let mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
    let mockReferralService: MockReferralService = new MockReferralService();
    let mockReportService: MockReportService = new MockReportService();
    let mockLocalizationService: MockLocalizationService = new MockLocalizationService();
    let mockFileService: MockFileService = new MockFileService();
    let mockCountryService: MockCountryService = new MockCountryService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    let mockAuthService: MockAuthService = new MockAuthService();
    let mockRouter = new MockRouter();
    let mockItemValuesPipe = new MockItemValuesPipe();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: ReferralService, useValue: mockReferralService },
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: AuthService, useValue: mockAuthService },
                { provide: ActivatedRoute, useValue: { params: Observable.of( { target: 'referral' }) }},
                { provide: Router, useValue: mockRouter },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReferralService, ReportService, LocalizationService, FileService, CountryService, PublisherAccountService, AuthService, ActivatedRoute, Router, ItemValuesPipe],
        ( creativeService: CreativeService,
          siteService: SiteService,
          campaignService: CampaignService,
          dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          googleChartsService: GoogleChartsService,
          referralService: ReferralService,
          reportService: ReportService,
          localizationService: LocalizationService,
          fileService: FileService,
          countryService: CountryService,
          publisherAccountService: PublisherAccountService,
          authService: AuthService,
          activatedRoute: ActivatedRoute,
          matDialog: MatDialog,
          itemValuesPipe: ItemValuesPipe
          ) => {
            underTest = new ConversionReportComponent( creativeService,
                siteService,
                campaignService,
                dateRangePickerService,
                momentService,
                googleChartsService,
                referralService,
                reportService,
                localizationService,
                fileService,
                countryService,
                publisherAccountService,
                authService,
                activatedRoute,
                matDialog,
                itemValuesPipe );
        } ) );

    it( 'Method ngOnInit SHOULD set correct conversion reports WHEN called', () => {
        // given
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'loadConditions' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'loadZoneId' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'findReportByInvoiceAndPaymentDate' ).and.stub();
        spyOn( underTest, 'initConversionStatus' ).and.stub();
        spyOn( underTest, 'checkAccountActivated' ).and.stub();
        spyOn( underTest, 'setEmail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.loadConditions ).toHaveBeenCalled();
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.loadZoneId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.findReportByInvoiceAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.initConversionStatus ).toHaveBeenCalled();
        expect( underTest.checkAccountActivated ).toHaveBeenCalled();
        expect( underTest.setEmail ).toHaveBeenCalled();
    } );
    
    it( 'Method showReport SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        spyOn( underTest, 'setPage' ).and.stub();
        underTest.currentPage = 1;
        
        // when
        underTest.showReport();

        // then
        expect( underTest.setPage ).toHaveBeenCalled();
    } );

    it( 'Method setPage SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        const pageNo = 1; 

        spyOn( underTest, 'setCurrentPageData' ).and.stub();

        // when
        underTest.setPage(pageNo);

        // then
        expect( underTest.currentPage ).toBe( pageNo );
        expect( underTest.setCurrentPageData ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setCurrentPageData SHOULD set correct conversion campaign summary reports WHEN get conversions report successfully', () => {
        // given
        const conversion1: CampaignSummary = createConversionCampaignSummary( 123 );
        const conversion2: CampaignSummary = createConversionCampaignSummary( 412 );
        const conversionReportItems: CampaignSummary[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const totalConversionsCount: number = 250;
        const isPostbackEnabled: boolean = false;
        const campaignCount: number = 2;
        const expected: ConversionReportDetails = new ConversionReportDetails( conversionReportItems, totalReward, totalConversionsCount, false, 2,'USD');

        const response: Observable<ConversionReportDetails> = Observable.of( expected );
        spyOn( mockReportService, 'getConversionCampaignSummaryReport' ).and.returnValue( response );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.stub();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();

        // when
        underTest.setCurrentPageData();

        // then
        expect( underTest.conversionCampaignSummaries ).toBe( conversionReportItems );
        expect( underTest.currentPageData ).toBe( conversionReportItems );
        expect( underTest.totalReward ).toBe( totalReward );
        expect( underTest.totalConversionsCount ).toBe( totalConversionsCount );
        expect( underTest.allItemsCount ).toBe( campaignCount );
        expect( underTest.isPostbackEnabled ).toBe( isPostbackEnabled );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setCurrentPageData SHOULD call method setPagination WHEN get conversions report successfully', () => { 
        //given
        const conversion1: CampaignSummary = createConversionCampaignSummary( 123 );
        const conversion2: CampaignSummary = createConversionCampaignSummary( 412 );
        const conversionReportItems: CampaignSummary[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const totalConversionsCount: number = 250;
        const isPostbackEnabled: boolean = false;
        const campaignCount: number = 2;
        const expected: ConversionReportDetails = new ConversionReportDetails( conversionReportItems, totalReward, totalConversionsCount, false, 2,'USD');

        const response: Observable<ConversionReportDetails> = Observable.of( expected );
        spyOn( mockReportService, 'getConversionCampaignSummaryReport' ).and.returnValue( response );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.stub();
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( underTest, 'setPagination' ).and.stub();

        // when
        underTest.setCurrentPageData();

        // then
        expect( underTest.setPagination ).toHaveBeenCalled();
    } );

    it( 'Method setRangePicker SHOULD set range picker by calling initDateRangePicker method and not call generateMonthRangePickerOptions method WHEN called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect( underTest.initDateRangePicker ).toHaveBeenCalled();
    } );

    it( 'Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatDate method WHEN called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let momentRange: any = {};
        momentRange.start = '2019-05-01';
        momentRange.end = '2019-06-01';
        let expectedFromDate: string = '2019-05-01';
        let expectedToDate: string = '2019-06-01';

        spyOn( mockMomentService, 'formatMonth' ).and.stub();
        spyOn( mockMomentService, 'formatDate' ).and.callFake( ( time: string ) => {
            if ( time == momentRange.start ) {
                return expectedFromDate;
            } else if ( time == momentRange.end ) {
                return expectedToDate;
            }
        } );
        spyOn( underTest, 'setRangePicker' ).and.stub();

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( mockMomentService.formatDate ).toHaveBeenCalledTimes( 2 );
        expect( mockMomentService.formatMonth ).not.toHaveBeenCalled();
    } );

    it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is true', () => {
        // given
        underTest.pickerRangeSwitch = true;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 - Dec 2018';
        const expected: string = 'Nov 2018 ~ Dec 2018  ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect( underTest.dateRangePicker.range ).toBe( expected );
        expect( underTest.pickerRangeSwitch ).toBeFalsy();
    } );

    it( 'Method refreshPickerRangeValue SHOULD set correct range of date range picker WHEN pickerRangeSwitch is false', () => {
        // given
        underTest.pickerRangeSwitch = false;
        underTest.dateRangePicker = [];
        underTest.dateRangePicker.range = 'Nov 2018 ~ Dec 2018';
        const expected: string = 'Nov 2018 ~ Dec 2018 ';

        // when
        underTest.refreshPickerRangeValue();

        // then
        expect( underTest.dateRangePicker.range ).toBe( expected );
        expect( underTest.pickerRangeSwitch ).toBeTruthy();
    } );

    it( 'Method setRangePickerByPaymentDate SHOULD set correct fromDate and toDate by paymentDate WHEN it called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let expectedDate: string = '2019-05-10';
        underTest.paymentDate = expectedDate;

        // when
        underTest.setRangePickerByPaymentDate();

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedDate );
        expect( underTest.conditions.toDate ).toBe( expectedDate );
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD not call any methods WHEN invoiceNumber is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = null;
        underTest.paymentDate = '2019-05-15';
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD not call any methods WHEN paymentMonth is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentDate = null;
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentDate SHOULD call correct methods WHEN invoiceNumber and paymentMonth are not null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentDate = '2019-05-15';
        spyOn( underTest, 'getInvoiceNumberAndPaymentDate' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentDate' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentDate();

        // then
        expect( underTest.getInvoiceNumberAndPaymentDate ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentDate ).toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidDate ).toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).toHaveBeenCalled();
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( underTest.showReport ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedReferralCampaign WHEN API call is successful and current route is forwarded from referral menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.setSelectedReferralCampaign ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedReferralCampaign WHEN API call is successful and current route is forwarded from report menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns WHEN error occurred and error instance is Error', () => {
        // given
        const error = new Error();
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'setSelectedReferralCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is found in affiliated campaigns', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const campaignId = 12;
        const campaignNames = ['test'];
        const campaignName = 'test';
        const campaignIds = "12";
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( campaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( campaignName, campaignId )];
        underTest.selectedCampaigns = [new ItemGroup( campaignName, campaignId )];
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( underTest.campaignsForSelector[0] );
        expect( underTest.conditions.selectedCampaignIds ).toBe( campaignIds );
        expect( underTest.conditions.selectedCampaignNames ).toEqual( campaignNames );
    });

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is not found in affiliated campaigns', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const referralCampaignId = 10;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( undefined );
    });

    it( 'Method setSelectedReferralCampaign SHOULD set correct value WHEN referral campaign id is not set in referral campaign setting', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const referralCampaignId = 0;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( undefined );
    });

    it( 'Method setCurrency SHOULD call API and set currency code WHEN called', () => {
        // given
        const countryCode: string = 'USD';
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( countryCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( underTest.currencyCode ).toBe( countryCode );
    });

    it( "Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN confirmed is true and request success", () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const isConfirmed = true;
        underTest.zoneId = 'Asia/Jakarta';
        const result = 'OK';
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( of( result ) );
        spyOn( underTest, 'setDownloadProcessInformationPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopupConfiguration ).toHaveBeenCalled();
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalled();
    });

    it( "Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN confirmed is true and request failed", () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const isConfirmed = true;
        underTest.zoneId = 'Asia/Jakarta';
        const result = 'error';
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( Observable.throwError( result ) );
        spyOn( underTest, 'setDownloadProcessInformationPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopupConfiguration ).not.toHaveBeenCalled();
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalled();
    });

    it( "Method confirmDownloadProcess SHOULD should close download confirmation popup WHEN called for cancellation", () => {
        // given
        const isConfirmed = false;

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
    });

    it( 'Method downloadReport SHOULD call showDownloadConfirmationPopup WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        spyOn( underTest, 'showDownloadConfirmationPopup' ).and.stub();
        spyOn( localStorage, 'setItem').and.stub();

        // when
        underTest.downloadReport();

        // then
        expect( underTest.showDownloadConfirmationPopup ).toHaveBeenCalledWith( underTest.conditions );
        expect( localStorage.setItem ).toHaveBeenCalledWith( localStorageName.conversionReport, JSON.stringify( underTest.conditions ) );
    });

    it( 'Method initConditions SHOULD set correct value WHEN called', () => {
        // given
        const fromDate = '2020-01-18';
        const toDate = '2020-01-19';
        spyOn( mockMomentService, 'getDateDaysBefore' ).and.returnValue( fromDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( toDate );
        spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.initConditions();

        // then
        expect( fromDate ).toBe( underTest.conditions.fromDate );
        expect( toDate ).toBe( underTest.conditions.toDate );

        expect( mockMomentService.getDateDaysBefore ).toHaveBeenCalledWith( defaultPeriodForDailyReport );
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
    });

    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country has approved and pending for merchant payment and periodBase is not confirmationDate ', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const result = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.isPendingFormerchantPayment ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country has approved and pending for merchant payment and periodBase is confirmationDate', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        const result = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.isPendingFormerchantPayment ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country do not has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const result = false;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.isPendingFormerchantPayment ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConversionDate SHOULD set conversion status selector value WHEN conversion date is selected and publisher country has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConversionDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConfirmationDate SHOULD set conversion status selector value WHEN confirmation date is selected and publisher country has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.approvedAndPendingForMerchant),
            new ItemGroup(conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConfirmationDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConfirmationDate SHOULD set conversion status selector value WHEN conversion date is selected and publisher country do not has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = false;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConfirmationDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForPaidDate SHOULD set conversion status selector value WHEN paid date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [ new ItemGroup(conversionStatus.approved)];

        // when
        underTest.changeConversionStatusSelectorForPaidDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN conversion date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.conversionDate;
        spyOn( underTest, 'changeConversionStatusSelectorForConversionDate' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForConversionDate ).toHaveBeenCalled();
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN confirmation date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
        spyOn( underTest, 'changeConversionStatusSelectorForConfirmationDate' ).and.stub();
        spyOn( underTest, 'changePendingStatusToAll' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForConfirmationDate ).toHaveBeenCalled();
        expect( underTest.changePendingStatusToAll ).toHaveBeenCalled();
    });

    it( 'Method changeConversionStatusSelector SHOULD set conversion status selector value WHEN paid Date is selected', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.paidDate;
        spyOn( underTest, 'changeConversionStatusSelectorForPaidDate' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();

        // when
        underTest.changeConversionStatusSelector();

        // then
        expect( underTest.changeConversionStatusSelectorForPaidDate ).toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).toHaveBeenCalled();
    });

    it( 'Method changePendingStatusToAll SHOULD set conversion status value is all WHEN conversion status is pending', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedConversionStatus = conversionStatus.pending ;
        const statusAll = conversionStatus.all
        const result = new Item(statusAll);

        // when
        underTest.changePendingStatusToAll();

        // then
        expect( underTest.selectedConversionStatus ).toEqual(result);
        expect( underTest.conditions.selectedConversionStatus ).toBe(statusAll);
    });

    it( 'Method changeStatusToApproved SHOULD set conversion status value is aprroved WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const statusApproved = conversionStatus.approved
        const result = new Item(statusApproved);

        // when
        underTest.changeStatusToApproved();

        // then
        expect( underTest.selectedConversionStatus ).toEqual(result);
        expect( underTest.conditions.selectedConversionStatus ).toBe(statusApproved);
    });

    it( "Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();

        // when
        underTest.checkAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeTruthy();
        expect( underTest.setEmailVerificationPopupConfiguration ).toHaveBeenCalled();
    });

    it( "Method checkAccountActivated SHOULD set isShowEmailVerificationPopup to false and not call setEmailVerificationPopupConfiguration WHEN account is activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();
        spyOn( underTest, "initConversionData" ).and.stub();

        // when
        let actual = underTest.checkAccountActivated();

        // then
        expect( actual ).toBeFalsy;
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
        expect( underTest.setEmailVerificationPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.initConversionData ).toHaveBeenCalled();
    });

    it( "Method setEmailVerificationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
        // given
        underTest.emailVerificationPopupConfiguration = new PopupConfiguration;
        const popupTitle = "Please confirm your email";
        const popupMessage = "message";
        spyOn( mockLocalizationService, "localizeWithParameters" ).and.returnValue( Observable.of( popupMessage ) );

        // when
        underTest.setEmailVerificationPopupConfiguration();

        // then
        expect( underTest.emailVerificationPopupConfiguration ).not.toBeNull();
        expect( underTest.emailVerificationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailVerificationPopupConfiguration.actionConfirmationButtonName ).toEqual( "Resend Activation Link" );
        expect( underTest.emailVerificationPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    });

    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.emailToResend = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isResendActivationLinkSuccess ).toBe( true );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.emailToResend = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isIncorrectEmail ).toBe( true );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.emailToResend = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isBadRequest ).toBe( true );
    } );

    it( 'Method setMail SHOULD set correct email WHEN API call is successful', () => {
        // given
        const email = 'email';
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.setEmail();

        // then
        expect( underTest.emailToResend.email ).toEqual( email );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method setMail SHOULD not set email WHEN error in API call', () => {
        // given
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.throwError( '' ) );

        // when
        underTest.setEmail();

        // then
        expect( underTest.emailToResend.email ).toBeUndefined();
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it( 'Method onDateTypeChanged SHOULD set correct datas WHEN it called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let expectedSelectedDateType: Item = new ItemGroup( periodBase.conversionDate )

        // when
        underTest.onDateTypeChanged(expectedSelectedDateType);

        // then
        expect( underTest.selectedDateType ).toBe( expectedSelectedDateType );
        expect( underTest.conditions.selectedPeriodBase ).toBe( periodBase.conversionDate );
    } );

    it('Method initConversionData SHOULD set correct datas WHEN it called', () => {
        // given
        const expected = new ConversionSummary();
        expected.rewardApprovedLastMonth = 213;
        expected.countConversionOccurredThisMonth = 4;
        expected.currencyCode = 'USD';
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(1);
        spyOn(mockReportService, 'getConversionSummary').and.returnValue(Observable.of(expected));

        // when
        underTest.initConversionData();

        // then
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockReportService.getConversionSummary).toHaveBeenCalled();
        expect(underTest.conversionSummary).toEqual(expected);
        expect(underTest.isLoading).toBeFalsy();
    });

    function createConversionCampaignSummary( reward: number ): CampaignSummary {
        let conversion: CampaignSummary = new CampaignSummary();
        conversion.totalReward = reward;
        conversion.campaignName = 'campaignName';
        conversion.completed = true;
        return conversion;
    }

    function createConversion( reward: number ): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
} );
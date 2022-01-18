import { inject, TestBed } from "@angular/core/testing";
import { ItemGroup, Item } from '../../../../../app/shared/models/common';
import { ActivatedRoute, Params } from '@angular/router';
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
    ConversionReport,
    ConversionReportConditions,
    ConversionReportDetails
} from "../../../../../app/shared/models/reports";
import { conversionStatus, localStorageName, periodBase } from "../../../../../app/shared/";
import { MatDialog } from "@angular/material";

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
}

class MockGoogleChartsService {

}

class MockReportService {

    getConversionReport() {
    }

    requestConversionReportForAsyncExport() {
    }
}

class MockLocalizationService {

}

class MockFileService {

}

class MockCountryService {
    hasAprrovedAndPendingForMerchantPayment(){}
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
}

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
                { provide: ActivatedRoute, useValue: { params: Observable.of( { target: 'referral' }) }},
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReferralService, ReportService, LocalizationService, FileService, CountryService, PublisherAccountService, ActivatedRoute],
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
          activatedRoute: ActivatedRoute,
          matDialog: MatDialog,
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
                activatedRoute,
                matDialog );
        } ) );

    it( 'Method showReport SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        const conversion1: ConversionReport = createConversion( 123 );
        const conversion2: ConversionReport = createConversion( 412 );
        const conversionReportItems: ConversionReport[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const isPostbackEnabled: boolean = false;
        const expected: ConversionReportDetails = new ConversionReportDetails( conversionReportItems, 535, 250, false );

        const response: Observable<ConversionReportDetails> = Observable.of( expected );
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( response );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.conversionReports ).toBe( conversionReportItems );
        expect( underTest.totalReward ).toBe( totalReward );
        expect( underTest.totalConversionsCount ).toBe( 250 );
        expect( underTest.setPage ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isPostbackEnabled ).toBeFalsy();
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
        const campaignName = 'test';
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( campaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( campaignName, campaignId )];

        // when
        underTest.setSelectedReferralCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaigns ).toEqual( [underTest.campaignsForSelector[0]] );
        expect( underTest.conditions.selectedCampaigns ).toEqual( [underTest.campaignsForSelector[0]] );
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

    it( 'Method onCampaignNameChanged SHOULD change campaign WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const selectedCampaigns =[new ItemGroup('shoppe', 1), new ItemGroup('lazada', 20)];
       
        // when
        underTest.onCampaignNameChanged(selectedCampaigns);

        // then
        expect( underTest.selectedCampaigns ).toBe( selectedCampaigns);
        expect( underTest.conditions.selectedCampaigns ).toBe( selectedCampaigns );
    });

    it( 'Method onDateTypeChanged SHOULD change date type and conversion status WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const selectedDateType = new Item( 'CONFIRMATION' );
        spyOn( underTest, 'changeConversionStatusSelector').and.stub(); 

        // when
        underTest.onDateTypeChanged( selectedDateType );

        // then
        expect( underTest.selectedDateType ).toBe( selectedDateType);
        expect( underTest.conditions.selectedPeriodBase ).toBe( selectedDateType.name );
        expect( underTest.changeConversionStatusSelector ).toHaveBeenCalled();
    });

    it( 'Method onStatusChanged SHOULD change conversion status WHEN it called', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const selectedStatus = new Item( 'PENDING' );
        spyOn( underTest, 'changeConversionStatusSelector').and.stub(); 
        // when
        underTest.onStatusChanged( selectedStatus );

        // then
        expect( underTest.selectedConversionStatus ).toBe( selectedStatus);
        expect( underTest.conditions.selectedConversionStatus ).toBe( selectedStatus.name );
    });
    
    it( 'Method initConversionStatus SHOULD set value conversion statuses WHEN publisher country has approved and pending for merchant payment and periodBase is not confirmationDate ', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        const result = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];
        spyOn( mockCountryService, 'hasAprrovedAndPendingForMerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.hasAprrovedAndPendingForMerchantPayment ).toHaveBeenCalled();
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
        spyOn( mockCountryService, 'hasAprrovedAndPendingForMerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.hasAprrovedAndPendingForMerchantPayment ).toHaveBeenCalled();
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
        spyOn( mockCountryService, 'hasAprrovedAndPendingForMerchantPayment' ).and.returnValue( of(result) );

        // when
        underTest.initConversionStatus();

        // then
        expect( underTest.isPendingAndApprovedForMerchantPayment ).toBe( result);
        expect( mockCountryService.hasAprrovedAndPendingForMerchantPayment ).toHaveBeenCalled();
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConversionDate SHOULD set conversion status selector value WHEN conversion date is selected and publisher country has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = true;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConversionDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
    });

    it( 'Method changeConversionStatusSelectorForConversionDate SHOULD set conversion status value is default WHEN conversion date is selected and conversion status is approved and pending for merchant payment ', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = true;
        underTest.conditions.selectedConversionStatus = conversionStatus.approvedAndPendingForMerchant;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
            new ItemGroup(conversionStatus.pending),
            new ItemGroup(conversionStatus.rejected)
        ];

        // when
        underTest.changeConversionStatusSelectorForConversionDate();

        // then
        expect( underTest.conversionStatuses ).toEqual(conversionStatuses);
        expect( underTest.conditions.selectedConversionStatus).toBe(conversionStatus.all);
        expect( underTest.selectedConversionStatus.name).toBe(conversionStatus.all);

    });

    it( 'Method changeConversionStatusSelectorForConversionDate SHOULD set conversion status selector value WHEN conversion date is selected and publisher country do not has approved and pending for merchant payment', () => {
        // give
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.isPendingAndApprovedForMerchantPayment = false;
        const conversionStatuses = [
            new ItemGroup(conversionStatus.all),
            new ItemGroup(conversionStatus.approved),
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

    function createConversion( reward: number ): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
} );
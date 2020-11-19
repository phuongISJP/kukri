import { inject, TestBed } from "@angular/core/testing";
import { Item, ItemGroup } from '../../../../../app/shared/models/common';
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
    ReferralService,
    ReportService,
    SiteService
} from "../../../../../app/shared/services";
import {
    ConversionReport,
    ConversionReportConditions,
    ConversionReportDetails
} from "../../../../../app/shared/models/reports";
import { localStorageName, periodBase } from "../../../../../app/shared/";

class MockCreativeService {

}

class MockCampaignService {

    listAffiliatedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return null;
    }
}

class MockDateRangePickerService {

    generateMonthRangePickerOptions() {
    }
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
}

class MockLocalizationService {

}

class MockFileService {

}

class MockCountryService {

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
                { provide: ActivatedRoute, useValue: { params: Observable.of( { target: 'referral' }) }}
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReferralService, ReportService, LocalizationService, FileService, CountryService, ActivatedRoute],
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
          activatedRoute: ActivatedRoute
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
                activatedRoute );
        } ) );

    it( 'Method showReport SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        const conversion1: ConversionReport = createConversion( 123 );
        const conversion2: ConversionReport = createConversion( 412 );
        const conversionReportItems: ConversionReport[] = [conversion1, conversion2];
        const totalReward: number = 535;
        const expected: ConversionReportDetails = new ConversionReportDetails( conversionReportItems, 535, 2 );

        const response: Observable<ConversionReportDetails> = Observable.of( expected );
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( response );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.conversionReports ).toBe( conversionReportItems );
        expect( underTest.totalReward ).toBe( totalReward );
        expect( underTest.totalConversionsCount ).toBe( 2 );
        expect( underTest.setPage ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setRangePicker SHOULD set range picker by calling generateMonthRangePickerOptions method and not call initDateRangePicker method WHEN selected base is paid month', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let expectedMonthRangePickerResult: any = 'range picked value';
        spyOn( underTest, 'isPaidMonthSelected' ).and.returnValue( true );
        spyOn( mockDateRangePickerService, 'generateMonthRangePickerOptions' ).and.returnValue( expectedMonthRangePickerResult );
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect( underTest.dateRangePicker ).toBe( expectedMonthRangePickerResult );
        expect( underTest.initDateRangePicker ).not.toHaveBeenCalled();
    } );

    it( 'Method setRangePicker SHOULD set range picker by calling initDateRangePicker method and not call generateMonthRangePickerOptions method WHEN selected base is not paid month', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        spyOn( underTest, 'isPaidMonthSelected' ).and.returnValue( false );
        spyOn( mockDateRangePickerService, 'generateMonthRangePickerOptions' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect( underTest.initDateRangePicker ).toHaveBeenCalled();
        expect( mockDateRangePickerService.generateMonthRangePickerOptions ).not.toHaveBeenCalled();
    } );

    it( 'Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatMonth method WHEN selected base is paid month', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let momentRange: any = {};
        momentRange.start = '2019-05-01';
        momentRange.end = '2019-06-01';
        let expectedFromDate: string = '2019-05';
        let expectedToDate: string = '2019-06';

        spyOn( mockMomentService, 'formatDate' ).and.stub();
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( ( time: string ) => {
            if ( time == momentRange.start ) {
                return expectedFromDate;
            } else if ( time == momentRange.end ) {
                return expectedToDate;
            }
        } );
        spyOn( underTest, 'isPaidMonthSelected' ).and.returnValue( true );
        spyOn( underTest, 'setRangePicker' ).and.stub();

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( mockMomentService.formatMonth ).toHaveBeenCalledTimes( 2 );
        expect( mockMomentService.formatDate ).not.toHaveBeenCalled();
    } );

    it( 'Method onDateRangeSelected SHOULD set correct fromDate and toDate by calling formatDate method WHEN selected base is not paid month', () => {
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
        spyOn( underTest, 'isPaidMonthSelected' ).and.returnValue( false );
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

    it( 'Method isPaidMonthSelected SHOULD return true WHEN selected base is paid month', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.paidMonth;

        // when
        let actual: boolean = underTest.isPaidMonthSelected();

        // then
        expect( actual ).toBeTruthy();
    } );

    it( 'Method isPaidMonthSelected SHOULD return false WHEN selected base is not paid month', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;

        // when
        let actual: boolean = underTest.isPaidMonthSelected();

        // then
        expect( actual ).toBeFalsy();
    } );

    it( 'Method setRangePickerByPaymentMonth SHOULD set correct fromDate and toDate by paymentMonth WHEN it called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        let expectedFromDate: string = '2019-05-01';
        let expectedToDate: string = '2019-05-31';
        spyOn( mockMomentService, 'getStartDateOfMonth' ).and.returnValue( '2019-05-01' );
        spyOn( mockMomentService, 'getEndDateOfMonthByGivenDate' ).and.returnValue( '2019-05-31' );

        // when
        underTest.setRangePickerByPaymentMonth();

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
    } );

    it( 'Method findReportByInvoiceAndPaymentMonth SHOULD not call any methods WHEN invoiceNumber is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = null;
        underTest.paymentMonth = '2019-05';
        spyOn( underTest, 'getInvoiceNumberAndPaymentMonth' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentMonth' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidMonth' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentMonth();

        // then
        expect( underTest.getInvoiceNumberAndPaymentMonth ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentMonth ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidMonth ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentMonth SHOULD not call any methods WHEN paymentMonth is null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentMonth = null;
        spyOn( underTest, 'getInvoiceNumberAndPaymentMonth' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentMonth' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidMonth' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentMonth();

        // then
        expect( underTest.getInvoiceNumberAndPaymentMonth ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentMonth ).not.toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidMonth ).not.toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).not.toHaveBeenCalled();
        expect( underTest.setRangePicker ).not.toHaveBeenCalled();
        expect( underTest.showReport ).not.toHaveBeenCalled();
    } );

    it( 'Method findReportByInvoiceAndPaymentMonth SHOULD call correct methods WHEN invoiceNumber and paymentMonth are not null', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.invoiceNumber = 'ATID201604-4';
        underTest.paymentMonth = '2019-05';
        spyOn( underTest, 'getInvoiceNumberAndPaymentMonth' ).and.stub();
        spyOn( underTest, 'setRangePickerByPaymentMonth' ).and.stub();
        spyOn( underTest, 'setSelectedPeriodBaseToPaidMonth' ).and.stub();
        spyOn( underTest, 'changeStatusToApproved' ).and.stub();
        spyOn( underTest, 'setRangePicker' ).and.stub();
        spyOn( underTest, 'showReport' ).and.stub();

        // when
        underTest.findReportByInvoiceAndPaymentMonth();

        // then
        expect( underTest.getInvoiceNumberAndPaymentMonth ).toHaveBeenCalled();
        expect( underTest.setRangePickerByPaymentMonth ).toHaveBeenCalled();
        expect( underTest.setSelectedPeriodBaseToPaidMonth ).toHaveBeenCalled();
        expect( underTest.changeStatusToApproved ).toHaveBeenCalled();
        expect( underTest.setRangePicker ).toHaveBeenCalled();
        expect( underTest.showReport ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedCampaign WHEN API call is successful and current route is forwarded from referral menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( of( campaigns ) );
        spyOn( underTest, 'setSelectedCampaign' ).and.stub();

        // when
        underTest.loadCampaigns();

        // then
        expect( underTest.setSelectedCampaign ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.campaignsForSelector ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD set campaignsForSelector campaigns and set selectedCampaign WHEN API call is successful and current route is forwarded from report menu', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        spyOn( mockCampaignService, 'listAffiliatedCampaignsName' ).and.returnValue( of( campaigns ) );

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

        // when
        underTest.loadCampaigns();

        // then
        expect( mockCampaignService.listAffiliatedCampaignsName ).toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method setSelectedCampaign SHOULD set correct value WHEN referral campaign id is found in affiliated campaigns', () => {
        // given
        const referralCampaignId = 12;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];

        // when
        underTest.setSelectedCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( underTest.campaignsForSelector[0] );
    });

    it( 'Method setSelectedCampaign SHOULD set correct value WHEN referral campaign id is not found in affiliated campaigns', () => {
        // given
        const referralCampaignId = 10;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];
        const selectedCampaign: any = undefined;

        // when
        underTest.setSelectedCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( selectedCampaign );
    });

    it( 'Method setSelectedCampaign SHOULD set correct value WHEN referral campaign id is not set in referral campaign setting', () => {
        // given
        const referralCampaignId = 0;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        underTest.campaignsForSelector = [new ItemGroup( 'test', 12 )];
        const selectedCampaign: any = undefined;

        // when
        underTest.setSelectedCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toBe( selectedCampaign );
    });

    it( 'Method setSelectedCampaign SHOULD set correct value WHEN referral campaign id is not same with selected campaign of local storage', () => {
        // given
        const referralCampaignId = 10;
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( of( referralCampaignId ) );
        let selectedCampaignInLocalStorage = {name:'test', value: '11'};
        localStorage.setItem(localStorageName.selectedCampaign, JSON.stringify(selectedCampaignInLocalStorage));
        let selectedCampaign: any = undefined;

        // when
        underTest.setSelectedCampaign();

        // then
        expect( mockReferralService.findReferralCampaignId ).toHaveBeenCalled();
        expect( underTest.selectedCampaign ).toEqual( selectedCampaignInLocalStorage );
    });

    function createConversion( reward: number ): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
} );
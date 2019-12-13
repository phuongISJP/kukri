import { inject, TestBed } from "@angular/core/testing";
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
    ReportService,
    SiteService
} from "../../../../../app/shared/services";
import { ConversionReport } from "../../../../../app/shared/models/reports/conversion-report/conversion-report.model";
import { Observable } from "rxjs/Observable";
import { periodBase } from "../../../../../app/shared/";
import { ConversionReportConditions } from "../../../../../app/shared/models/reports/conversion-report/conversion-report-conditions.model";

class MockCreativeService {

}

class MockCampaignService {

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

describe( 'Test ConversionReportComponent: ', () => {
    let underTest: ConversionReportComponent;
    let mockCreativeService: MockCreativeService = new MockCreativeService();
    let mockCampaignService: MockCampaignService = new MockCampaignService();
    let mockDateRangePickerService: MockDateRangePickerService = new MockDateRangePickerService();
    let mockMomentService: MockMomentService = new MockMomentService();
    let mockGoogleChartsService: MockGoogleChartsService = new MockGoogleChartsService();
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
                { provide: ReportService, useValue: mockReportService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService, DateRangePickerService, MomentService, GoogleChartsService, ReportService, LocalizationService, FileService, CountryService],
        ( creativeService: CreativeService,
          siteService: SiteService,
          campaignService: CampaignService,
          dateRangePickerService: DateRangePickerService,
          momentService: MomentService,
          googleChartsService: GoogleChartsService,
          reportService: ReportService,
          localizationService: LocalizationService,
          fileService: FileService,
          countryService: CountryService ) => {
            underTest = new ConversionReportComponent( creativeService,
                siteService,
                campaignService,
                dateRangePickerService,
                momentService,
                googleChartsService,
                reportService,
                localizationService,
                fileService,
                countryService );
        } ) );

    it( 'Method showReport SHOULD set correct conversion reports WHEN get conversions report successfully', () => {
        // given
        const conversion1: ConversionReport = createConversion( 123 );
        const conversion2: ConversionReport = createConversion( 412 );
        const expected: ConversionReport[] = [conversion1, conversion2];
        const response: Observable<ConversionReport[]> = Observable.of( expected );
        spyOn( mockReportService, 'getConversionReport' ).and.returnValue( response );
        spyOn( underTest, 'setPage' ).and.stub();
        spyOn( underTest, 'setTotalReward' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.conversionReports ).toBe( expected );
        expect( underTest.setPage ).toHaveBeenCalled();
        expect( underTest.setTotalReward ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setTotalReward SHOULD return correct total reward WHEN get conversions report successfully', () => {
        // given
        const conversion1: ConversionReport = createConversion( 123 );
        const conversion2: ConversionReport = createConversion( 345 );
        underTest.conversionReports = [conversion1, conversion2];

        // when
        underTest.setTotalReward();

        // then
        expect( 468 ).toBe( underTest.totalReward );
    } );

    it( 'Method setTotalReward SHOULD return zero WHEN conversions report is empty', () => {
        // given
        underTest.conversionReports = [];

        // when
        underTest.setTotalReward();

        // then
        expect( 0 ).toBe( underTest.totalReward );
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

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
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

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.conditions.fromDate ).toBe( expectedFromDate );
        expect( underTest.conditions.toDate ).toBe( expectedToDate );
        expect( mockMomentService.formatDate ).toHaveBeenCalledTimes( 2 );
        expect( mockMomentService.formatMonth ).not.toHaveBeenCalled();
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

    function createConversion( reward: number ): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
} );
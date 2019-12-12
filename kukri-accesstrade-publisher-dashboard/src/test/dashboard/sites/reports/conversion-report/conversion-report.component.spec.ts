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

class MockCreativeService {

}

class MockCampaignService {

}

class MockDateRangePickerService {

}

class MockMomentService {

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
        const conversion1: ConversionReport = createConversion(123);
        const conversion2: ConversionReport = createConversion(412);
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
        const conversion1: ConversionReport = createConversion(123);
        const conversion2: ConversionReport = createConversion(345);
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

    function createConversion( reward: number ): ConversionReport {
        let conversion: ConversionReport = new ConversionReport();
        conversion.reward = reward;
        conversion.campaignName = 'campaignName';
        return conversion;
    }
} );
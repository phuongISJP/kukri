import { inject, TestBed } from '@angular/core/testing';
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
    ReportService,
    SiteService
} from '../../../../app';
import * as moment from 'moment';
import {
    DateBasedReportComponent
} from '../../../../app/dashboard/sites/reports/date-based-report.component';

class MockDateRangePickerService {
    generateOptionsForCustomCreativeSearch() {
        return null;
    }
}

class MockPublisherAccountService {
}

class MockMomentService {
}

class MockGoogleChartsService {
}

class MockCountryService {
}

class MockCreativeService {
}

class MockSiteService {
}

class MockCampaignService {
}

class MockReportService {
}

class MockLocalizationService {
}

class MockFileService {
}

describe( 'DateBasedReportComponent Test', () => {
    let underTest: DateBasedReportComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockMomentService = new MockMomentService();
    let mockGoogleChartsService = new MockGoogleChartsService()
    const mockCreativeService = new MockCreativeService()
    const mockCountryService = new MockCountryService()
    const mockSiteService = new MockSiteService()
    const mockCampaignService = new MockCampaignService()
    const mockReportService = new MockReportService()
    const mockLocalizationService = new MockLocalizationService()
    const mockFileService = new MockFileService()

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
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
            ]
        } );
    } );

    beforeEach( inject( [CreativeService, SiteService, CampaignService,
            DateRangePickerService, MomentService, GoogleChartsService, ReportService,
            LocalizationService, FileService, CountryService, PublisherAccountService],
        ( creativeService: CreativeService, siteService: SiteService,
          campaignService: CampaignService, dateRangePickerService: DateRangePickerService,
          momentService: MomentService, googleChartsService: GoogleChartsService,
          reportService: ReportService, localizationService: LocalizationService,
          fileService: FileService, countryService: CountryService,
          publisherAccountService: PublisherAccountService ) => {
            underTest = new DateBasedReportComponent(
                creativeService, siteService, campaignService, dateRangePickerService,
                momentService, googleChartsService, reportService, localizationService,
                fileService, countryService, publisherAccountService );
        } ) );

    it( 'Method initDateRangePickerWithoutShowCalendar SHOULD called correct method WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const options = {
            options: {
                autoApply: true,
                startDate: moment( startDate ),
                endDate: moment( endDate ),
                minDate: moment( '2017-12-01' ),
                maxDate: moment( '2018-02-28' ),
                dateLimit: {
                    days: 30
                },
                ranges: [],
                opens: 'center',
                buttonClasses: ['btn'],
                format: 'YYYY-MM-DD',
                separator: ' ~ ',
                locale: {
                    format: 'MMM DD, YYYY'
                },
                alwaysShowCalendars: false,
                showCustomRangeLabel: true
            },
            range: 'Jan 01, 2018 ~ Jan 31, 2018'
        };
        spyOn( mockDateRangePickerService, 'generateOptionsForCustomCreativeSearch' ).and.returnValue( options );

        // when
        underTest.initDateRangePickerWithoutShowCalendar( startDate, endDate );

        // then
        expect( underTest.dateRangePicker ).toEqual( options );
    } );
} );

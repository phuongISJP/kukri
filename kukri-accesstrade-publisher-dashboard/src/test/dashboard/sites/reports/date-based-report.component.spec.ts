import {TestBed, inject} from '@angular/core/testing';
import {
    CampaignService,
    CountryService,
    CreativeService,
    dailyReportMaxDays,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    maximumNumberOfFutureMonths,
    MomentService,
    PublisherAccountService,
    reportMinDate,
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

describe('DateBasedReportComponent Test', () => {
    let underTest: DateBasedReportComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: MomentService},
                {provide: CountryService},
                {provide: CampaignService},
                {provide: CreativeService},
                {provide: SiteService},
                {provide: GoogleChartsService},
                {provide: ReportService},
                {provide: LocalizationService},
                {provide: FileService},
                {provide: PublisherAccountService},
                {provide: DateRangePickerService, useValue: mockDateRangePickerService}]
        });
    });

    beforeEach(inject([CreativeService, SiteService, CampaignService,
            DateRangePickerService, MomentService, GoogleChartsService, ReportService,
            LocalizationService, FileService, CountryService, PublisherAccountService],
        (creativeService: CreativeService, siteService: SiteService,
         campaignService: CampaignService, dateRangePickerService: DateRangePickerService,
         momentService: MomentService, googleChartsService: GoogleChartsService,
         reportService: ReportService, localizationService: LocalizationService,
         fileService: FileService, countryService: CountryService,
         publisherAccountService: PublisherAccountService) => {
            underTest = new DateBasedReportComponent(
                creativeService, siteService, campaignService, dateRangePickerService,
                momentService, googleChartsService, reportService, localizationService,
                fileService, countryService, publisherAccountService);
        }));

    it('Method initDateRangePickerWithoutShowCalendar SHOULD called correct method WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const options = {
            options: {
                autoApply: true,
                startDate: moment(startDate),
                endDate: moment(endDate),
                minDate: moment('2017-12-01'),
                maxDate: moment('2018-02-28'),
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
        spyOn(mockDateRangePickerService, 'generateOptionsForCustomCreativeSearch').and.returnValue(options);

        // when
        underTest.initDateRangePickerWithoutShowCalendar(startDate, endDate);

        // then
        expect(underTest.dateRangePicker).toEqual(options);
    });
});

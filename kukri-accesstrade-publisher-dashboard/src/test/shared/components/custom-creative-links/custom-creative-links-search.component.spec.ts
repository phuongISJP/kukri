import {inject, TestBed} from '@angular/core/testing';
import {
    CreativeService,
    GoogleChartsService,
    SiteService,
    LocalizationService,
    CustomCreativeLinksSearchCondition,
    CustomCreativeLinksSearchComponent,
    CampaignService,
    DateRangePickerService,
    MomentService, ReportService, FileService, CountryService, PublisherAccountService
} from '../../../../app';
import {DatePipe} from '@angular/common';

class MockMomentService {
    getMoment() {
        return null;
    }
}

class MockGoogleChartsService {
    isSmartPhoneWidth(): boolean {
        return false;
    }
}

class MockDatePipe {
    transform(value: any, format?: string, timezone?: string, locale?: string): string {
        return null;
    }
}

describe('CustomCreativeLinksSearchComponent Test', () => {
    let underTest: CustomCreativeLinksSearchComponent;
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockDatePipe = new MockDatePipe();
    const mockMomentService = new MockMomentService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: DatePipe, useValue: mockDatePipe},
                {provide: CreativeService},
                {provide: SiteService},
                {provide: CampaignService},
                {provide: GoogleChartsService, useValue: mockGoogleChartsService},
                {provide: DateRangePickerService},
                {provide: MomentService, useValue: mockMomentService},
                {provide: ReportService},
                {provide: LocalizationService},
                {provide: FileService},
                {provide: CountryService},
                {provide: PublisherAccountService}
            ]
        });
    });

    beforeEach(
        inject([DatePipe, CreativeService, SiteService, CampaignService,
                GoogleChartsService, DateRangePickerService, MomentService, ReportService,
                LocalizationService, FileService, CountryService, PublisherAccountService],
            (datePipe: DatePipe, creativeService: CreativeService,
             siteService: SiteService, campaignService: CampaignService,
             googleChartsService: GoogleChartsService,
             dateRangePickerService: DateRangePickerService, momentService: MomentService,
             reportService: ReportService, localizationService: LocalizationService,
             fileService: FileService, countryService: CountryService,
             publisherAccountService: PublisherAccountService) => {
                underTest = new CustomCreativeLinksSearchComponent(
                    datePipe, creativeService, siteService, campaignService,
                    googleChartsService, dateRangePickerService, momentService, reportService,
                    localizationService, fileService, countryService, publisherAccountService);
            }
        )
    );

    it('Method ngOnInit SHOULD called method correctly WHEN called', () => {
        // given
        spyOn(underTest, 'initConditions').and.stub();
        spyOn(underTest, 'setRangePicker').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initConditions).toHaveBeenCalled();
        expect(underTest.setRangePicker).toHaveBeenCalled();
    });

    it('Method initConditions SHOULD work correctly WHEN called', () => {
        // given
        underTest.isShowing = true;
        const currentDate = new Date().toISOString();
        const fromDate = '2023-03-01';
        underTest.conditions =
            new CustomCreativeLinksSearchCondition('', fromDate, '');
        spyOn(mockMomentService, 'getMoment').and.returnValue(currentDate);
        spyOn(mockDatePipe, 'transform').and.returnValue(fromDate);
        spyOn(mockGoogleChartsService, 'isSmartPhoneWidth').and.returnValue(true);
        const expected = new CustomCreativeLinksSearchCondition('', fromDate, currentDate);

        // when
        underTest.initConditions();

        // then
        expect(underTest.conditions).toEqual(expected);
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
    });

    it('Method search SHOULD emits a event with correct data WHEN called', () => {
        // given
        const expected = new CustomCreativeLinksSearchCondition('emma', '2023-03-01', '2023-03-22');
        underTest.conditions = expected;
        underTest.keyword = 'emma';
        spyOn(underTest.searchEvent, 'emit').and.callThrough();

        // when
        underTest.search();

        // then
        expect(underTest.searchEvent.emit).toHaveBeenCalledWith(expected);
    });

    it('Method showHideSearchCondition SHOULD emits a event with correct data WHEN called', () => {
        // given
        underTest.isSearchingConditionExpanded = true;
        spyOn(underTest.isExpanded, 'emit').and.callThrough();

        // when
        underTest.showHideSearchCondition();

        // then
        expect(underTest.isSearchingConditionExpanded).toBeFalsy();
        expect(underTest.isExpanded.emit).toHaveBeenCalledWith(false);
    });

    it('Method setRangePicker SHOULD called correct function when called', () => {
        // given
        const fromDate = '2023-03-01';
        const toDate = '2023-03-22';
        underTest.conditions = new CustomCreativeLinksSearchCondition('', fromDate, toDate);
        spyOn(underTest, 'initDateRangePickerWithoutShowCalendar').and.stub();

        // when
        underTest.setRangePicker();

        // then
        expect(underTest.initDateRangePickerWithoutShowCalendar).toHaveBeenCalledWith(fromDate, toDate);
    });
});
import { TestBed } from '@angular/core/testing';
import { DateRangePickerService } from './date-range-picker.service';
import { MomentService } from './moment.service';
import { DateRange } from '../../models';
import * as moment from 'moment';

describe('DateRangePickerService Test', () => {
    let underTest: DateRangePickerService;
    let momentService: jasmine.SpyObj<MomentService>;

    beforeEach(() => {
        const momentServiceSpy = jasmine.createSpyObj('MomentService', [
            'getMoment',
            'getMomentDate',
            'getMomentDateDaysBefore',
            'getMomentStartDateOfThisWeek',
            'getMomentEndDateOfThisWeek',
            'getMomentStartDateOfLatestWeeks',
            'getMomentEndDateOfLatestWeeks',
            'getMomentStartDateOfThisMonth',
            'getMomentEndDateOfThisMonth',
            'getMomentStartDateOfLatestMonths',
            'getMomentEndDateOfLatestMonths',
            'getMomentEndDateOfNextMonths',
            'getMomentStartDateOfThisYear',
            'getMomentEndDateOfThisYear',
            'getMomentStartDateOfLatestYears',
            'getMomentEndDateOfLatestYears',
            'getMomentOfAfterMonths',
            'generateDateRange',
            'getStartDateTimeOfGivenDate',
            'getEndDateTimeOfGivenDate',
            'formatDate',
            'addDaysWithTimezone',
            'addMonthsWithTimezone'
        ]);
        momentServiceSpy.defaultDateFormat = 'YYYY-MM-DD';
        momentServiceSpy.longDateFormat = 'DD MMM YYYY';
        momentServiceSpy.dateRangeSeparator = ' - ';
        momentServiceSpy.defaultMonthFormat = 'YYYY-MM';
        momentServiceSpy.longMonthFormat = 'MMM YYYY';

        TestBed.configureTestingModule({
            providers: [
                DateRangePickerService,
                { provide: MomentService, useValue: momentServiceSpy }
            ]
        });

        underTest = TestBed.inject(DateRangePickerService);
        momentService = TestBed.inject(MomentService) as jasmine.SpyObj<MomentService>;

        const mockMoment = moment('2023-01-15');
        momentService.getMoment.and.returnValue(mockMoment);
        momentService.getMomentDate.and.returnValue(mockMoment);
        momentService.getMomentDateDaysBefore.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfThisWeek.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfThisWeek.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfLatestWeeks.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfLatestWeeks.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfThisMonth.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfThisMonth.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfLatestMonths.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfLatestMonths.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfNextMonths.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfThisYear.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfThisYear.and.returnValue(mockMoment);
        momentService.getMomentStartDateOfLatestYears.and.returnValue(mockMoment);
        momentService.getMomentEndDateOfLatestYears.and.returnValue(mockMoment);
        momentService.getMomentOfAfterMonths.and.returnValue(mockMoment);
        momentService.getStartDateTimeOfGivenDate.and.returnValue(mockMoment);
        momentService.getEndDateTimeOfGivenDate.and.returnValue(mockMoment);
        momentService.generateDateRange.and.returnValue('15 Jan 2023 - 15 Jan 2023');
        momentService.formatDate.and.returnValue('2023-01-15');
        momentService.addDaysWithTimezone.and.returnValue(mockMoment);
        momentService.addMonthsWithTimezone.and.returnValue(mockMoment);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method quickRangeItems SHOULD initialize quick range items WHEN service is created', () => {
        // then
        expect(underTest.quickRangeItems).toBeDefined();
        expect(underTest.quickRangeItems['Today'] instanceof DateRange).toBe(true);
        expect(underTest.quickRangeItems['Yesterday'] instanceof DateRange).toBe(true);
        expect(underTest.quickRangeItems['This Week'] instanceof DateRange).toBe(true);
    });

    it('Method generateOptions SHOULD generate date range picker options with default parameters WHEN called with start and end dates', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateOptions(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options).toBeDefined();
        expect(result.options.autoApply).toBe(true);
        expect(result.options.alwaysShowCalendars).toBe(true);
        expect(result.options.showCustomRangeLabel).toBe(true);
        expect(result.range).toBe('15 Jan 2023 - 15 Jan 2023');
    });

    it('Method generateOptions SHOULD generate options without calendars WHEN specified', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateOptions(startDate, endDate, false, false);

        // then
        expect(result.options.alwaysShowCalendars).toBe(false);
        expect(result.options.showCustomRangeLabel).toBe(false);
    });

    it('Method generateOptionsForCustomCreativeSearch SHOULD generate options for custom creative search WHEN called with dates', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateOptionsForCustomCreativeSearch(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options).toBeDefined();
        expect(result.options.autoApply).toBe(true);
        expect(momentService.getMomentDate).toHaveBeenCalledWith(startDate);
    });

    it('Method generateOptionsForCustomCreativeSearch SHOULD generate options with custom parameters WHEN specified', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateOptionsForCustomCreativeSearch(startDate, endDate, false, false);

        // then
        expect(result.options.alwaysShowCalendars).toBe(false);
        expect(result.options.showCustomRangeLabel).toBe(false);
    });

    it('Method getDateRanges SHOULD return date ranges object WHEN called', () => {
        // when
        const ranges = underTest.getDateRanges();

        // then
        expect(ranges).toBeDefined();
        expect(ranges['Today']).toBeDefined();
        expect(ranges['Yesterday']).toBeDefined();
        expect(ranges['Last 7 Days']).toBeDefined();
        expect(ranges['This Week']).toBeDefined();
        expect(ranges['This Month']).toBeDefined();
    });

    it('Method generateDateRangePickerForCustomCreativeSearch SHOULD generate custom creative search ranges WHEN called with start date', () => {
        // given
        const startDate = '2023-01-01';

        // when
        const ranges = underTest.generateDateRangePickerForCustomCreativeSearch(startDate);

        // then
        expect(ranges).toBeDefined();
        expect(ranges['Any Time']).toBeDefined();
        expect(ranges['This Week']).toBeDefined();
        expect(ranges['This Month']).toBeDefined();
        expect(momentService.getMomentDate).toHaveBeenCalledWith(startDate);
    });

    it('Method generateMonthRangePickerOptions SHOULD generate month range picker options WHEN called with start and end dates', () => {
        // given
        const startDate = '2023-01';
        const endDate = '2023-12';

        // when
        const result = underTest.generateMonthRangePickerOptions(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options.autoApply).toBe(true);
        expect(result.options.opens).toBe('center');
        expect(result.options.alwaysShowCalendars).toBe(true);
    });

    it('Method generateMonthRangePickerOptions SHOULD use custom parent element and position WHEN specified', () => {
        // given
        const startDate = '2023-01';
        const endDate = '2023-12';
        const parentEl = 'customParent';
        const opens = 'left';

        // when
        const result = underTest.generateMonthRangePickerOptions(startDate, endDate, parentEl, opens);

        // then
        expect(result.options.parentEl).toBe('#customParent');
        expect(result.options.opens).toBe('left');
    });

    it('Method generateMobileDateRangePickerOptions SHOULD generate mobile date range picker options WHEN called with dates', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateMobileDateRangePickerOptions(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options.showDropdowns).toBe(true);
        expect(result.options.linkedCalendars).toBe(false);
    });

    it('Method generateMobileDateRangePickerOptions SHOULD use custom parent element WHEN specified', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';
        const parentEl = 'mobileParent';

        // when
        const result = underTest.generateMobileDateRangePickerOptions(startDate, endDate, parentEl);

        // then
        expect(result.options.parentEl).toBe('#mobileParent');
    });

    it('Method generateInvoiceSearchDateRangePickerOptions SHOULD generate invoice search options WHEN called with dates', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateInvoiceSearchDateRangePickerOptions(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options.showDropdowns).toBe(true);
        expect(result.options.ranges).toBeDefined();
    });

    it('Method generateDateSinglePickerOptions SHOULD generate single date picker options WHEN called with date', () => {
        // given
        const date = '2023-01-15';

        // when
        const result = underTest.generateDateSinglePickerOptions(date);

        // then
        expect(result).toBeDefined();
        expect(result.options.singleDatePicker).toBe(true);
        expect(result.options.showDropdowns).toBe(true);
        expect(result.options.drops).toBe('down');
        expect(result.date).toBe(date);
    });

    it('Method generateDateSinglePickerOptions SHOULD use custom drops parameter WHEN specified', () => {
        // given
        const date = '2023-01-15';
        const drops = 'up';

        // when
        const result = underTest.generateDateSinglePickerOptions(date, drops);

        // then
        expect(result.options.drops).toBe('up');
    });

    it('Method generateDateRangePickerAiOptimizerOptions SHOULD generate AI optimizer options WHEN called with parameters', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';
        const daysLimit = 30;
        const monthsLimit = 1;

        // when
        const result = underTest.generateDateRangePickerAiOptimizerOptions(startDate, endDate, daysLimit, monthsLimit);

        // then
        expect(result).toBeDefined();
        expect(result.options.autoApply).toBe(true);
        expect(result.options.dateLimit.days).toBe(30);
        expect(result.options.ranges).toBeDefined();
        expect(result.options.ranges['Yesterday']).toBeDefined();
    });

    it('Method generateDateRangePickerOptions SHOULD generate standard date range picker options WHEN called with parameters', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';
        const daysBefore = 1;
        const daysLimit = 365;

        // when
        const result = underTest.generateDateRangePickerOptions(startDate, endDate, daysBefore, daysLimit);

        // then
        expect(result).toBeDefined();
        expect(result.options.autoApply).toBe(true);
        expect(result.options.dateLimit.days).toBe(365);
        expect(momentService.getMomentDateDaysBefore).toHaveBeenCalledWith(1);
    });

    it('Method generateOptionsForReportSearch SHOULD generate report search options WHEN called with dates', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';

        // when
        const result = underTest.generateOptionsForReportSearch(startDate, endDate);

        // then
        expect(result).toBeDefined();
        expect(result.options.showDropdowns).toBe(false);
        expect(result.options.showCustomRangeLabel).toBe(true);
        expect(result.options.linkedCalendars).toBe(false);
    });

    it('Method generateOptionsForReportSearch SHOULD use custom parent element WHEN specified', () => {
        // given
        const startDate = '2023-01-01';
        const endDate = '2023-01-31';
        const parentEl = 'reportParent';

        // when
        const result = underTest.generateOptionsForReportSearch(startDate, endDate, parentEl);

        // then
        expect(result.options.parentEl).toBe('#reportParent');
    });

    it('Method generateDateRanges SHOULD generate date ranges from labels WHEN called with labels array', () => {
        // given
        const labels = ['Today', 'Yesterday', 'This Week'];

        // when
        const result = underTest.generateDateRanges(labels);

        // then
        expect(result).toBeDefined();
        expect(result['Today']).toBeDefined();
        expect(result['Yesterday']).toBeDefined();
        expect(result['This Week']).toBeDefined();
        expect(Array.isArray(result['Today'])).toBe(true);
    });

    it('Method generateDateRanges SHOULD return empty object WHEN called with empty labels array', () => {
        // given
        const emptyLabels: string[] = [];

        // when
        const result = underTest.generateDateRanges(emptyLabels);

        // then
        expect(result).toEqual({});
    });

    it('Method isMobile SHOULD detect mobile based on window width WHEN accessed', () => {
        // then
        expect(underTest.isMobile).toBeDefined();
        expect(typeof underTest.isMobile).toBe('boolean');
    });
});

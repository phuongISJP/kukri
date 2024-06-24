import {TestBed, inject} from '@angular/core/testing';
import {
    DateRangePickerService,
    MomentService, reportMinDate,
} from '../../../../app';
import * as moment from 'moment';

describe('DateRangePickerService Test', () => {
    let underTest: DateRangePickerService;
    let momentService: MomentService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [DateRangePickerService, MomentService]
        });
    });

    beforeEach(inject([DateRangePickerService, MomentService], (
        dateRangePickerService: DateRangePickerService,
        momentServiceInjection: MomentService) => {
        momentService = momentServiceInjection;
        underTest = dateRangePickerService;
    }));

    it('Method generateDateRangePickerAiOptimizerOptions SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const today = '2018-03-01';
        const yesterDay = '2018-02-28';
        const minDate = '2017-12-01';
        const periodFrom = 30;
        const periodTo = 1;

        spyOn(momentService, 'getMoment').and.callFake(() => {
            return moment(today);
        });

        // when
        const actual = underTest.generateDateRangePickerAiOptimizerOptions(startDate, endDate, periodFrom, periodTo);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.minDate.format()).toBe(moment(minDate).format());
        expect(actualOptions.maxDate.format()).toBe(moment(yesterDay).format());
        expect(actualOptions.dateLimit.days).toBe(periodFrom);
        expect(actualOptions.ranges.Yesterday[0].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges.Yesterday[1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['Last 7 Days'][0].format()).toBe(moment('2018-02-22').format());
        expect(actualOptions.ranges['Last 7 Days'][1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['Last 14 Days'][0].format()).toBe(moment('2018-02-15').format());
        expect(actualOptions.ranges['Last 14 Days'][1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['Last 30 Days'][0].format()).toBe(moment('2018-01-30').format());
        expect(actualOptions.ranges['Last 30 Days'][1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['This Week'][0].format()).toBe(moment('2018-02-25').format());
        expect(actualOptions.ranges['This Week'][1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['Last Week'][0].format()).toBe(moment('2018-02-18').format());
        expect(actualOptions.ranges['Last Week'][1].format()).toBe(moment('2018-02-24T23:59:59').format());
        expect(actualOptions.ranges['This Month'][0].format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.ranges['This Month'][1].format()).toBe(moment(yesterDay).format());
        expect(actualOptions.ranges['Last Month'][0].format()).toBe(moment('2018-02-01').format());
        expect(actualOptions.ranges['Last Month'][1].format()).toBe(moment('2018-02-28T23:59:59').format());
        expect(actualOptions.opens).toBe('center');
        expect(actualOptions.buttonClasses).toEqual(['btn']);
        expect(actualOptions.format).toBe('YYYY-MM-DD');
        expect(actualOptions.separator).toBe(' ~ ');
        expect(actualOptions.locale.format).toBe('MMM DD, YYYY');
        expect(actualOptions.alwaysShowCalendars).toBe(true);
        expect(actual.range).toBe('Jan 01, 2018 ~ Jan 31, 2018');
    });

    it('Method generateOptionsForCustomCreativeSearch SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const today = '2018-03-01';
        const ranges = {
            'Any Time': [moment('2018-01-01').format(), moment(today).format()],
            'This Week': [moment('2018-02-25').format(), moment('2018-02-28').format()],
            'Last Week': [moment('2018-02-18').format(), moment('2018-02-24T23:59:59').format()],
            'This Month': [moment('2018-03-01').format(), moment('2018-02-28').format()],
            'Last Month': [moment('2018-02-01').format(), moment('2018-02-28T23:59:59').format()]
        };
        spyOn(underTest, 'generateDateRangePickerForCustomCreativeSearch').and.returnValue(ranges);
        spyOn(momentService, 'getMoment').and.callFake(date => {
            return moment(today);
        });

        // when
        const actual = underTest.generateOptionsForCustomCreativeSearch(startDate, endDate);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.ranges).toEqual(ranges);
        expect(actualOptions.opens).toBe('center');
        expect(actualOptions.buttonClasses).toEqual(['btn']);
        expect(actualOptions.format).toBe('YYYY-MM-DD');
        expect(actualOptions.separator).toBe(' ~ ');
        expect(actualOptions.locale.format).toBe('MMM DD, YYYY');
        expect(actualOptions.alwaysShowCalendars).toBe(true);
        expect(actual.range).toBe('Jan 01, 2018 ~ Jan 31, 2018');
    });

    it('Method generateDateRangePickerForCustomCreativeSearch SHOULD return correct ranges WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const today = '2018-03-01';
        spyOn(momentService, 'getMomentDate').and.callFake(( date: moment.MomentInput) => {
            return moment(date);
        });
        spyOn(momentService, 'getMoment').and.callFake(() => {
            return moment(today);
        });
        spyOn(momentService, 'getMomentStartDateOfThisWeek').and.returnValue(moment('2018-02-25'));
        spyOn(momentService, 'getMomentEndDateOfThisWeek').and.returnValue(moment('2018-02-28'));
        spyOn(momentService, 'getMomentStartDateOfLatestWeeks').and.returnValue(moment('2018-02-18'));
        spyOn(momentService, 'getMomentEndDateOfLatestWeeks').and.returnValue(moment('2018-02-24T23:59:59'));
        spyOn(momentService, 'getMomentStartDateOfThisMonth').and.returnValue(moment('2018-03-01'));
        spyOn(momentService, 'getMomentEndDateOfThisMonth').and.returnValue(moment('2018-02-28'));
        spyOn(momentService, 'getMomentStartDateOfLatestMonths').and.returnValue(moment('2018-02-01'));
        spyOn(momentService, 'getMomentEndDateOfLatestMonths').and.returnValue(moment('2018-02-28T23:59:59'));

        // when
        const actual = underTest.generateDateRangePickerForCustomCreativeSearch(startDate);

        // then
        expect(actual).not.toBeNull();
        expect(actual['Any Time'][0].format()).toBe(moment(startDate).format());
        expect(actual['Any Time'][1].format()).toBe(moment(today).format());
        expect(actual['This Week'][0].format()).toBe(moment('2018-02-25').format());
        expect(actual['This Week'][1].format()).toBe(moment('2018-02-28').format());
        expect(actual['Last Week'][0].format()).toBe(moment('2018-02-18').format());
        expect(actual['Last Week'][1].format()).toBe(moment('2018-02-24T23:59:59').format());
        expect(actual['This Month'][0].format()).toBe(moment('2018-03-01').format());
        expect(actual['This Month'][1].format()).toBe(moment('2018-02-28').format());
        expect(actual['Last Month'][0].format()).toBe(moment('2018-02-01').format());
        expect(actual['Last Month'][1].format()).toBe(moment('2018-02-28T23:59:59').format());
    });

    it('Method generateOptionsTopPage SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const alwaysShowCalendars = false;
        const showCustomRangeLabel = true;
        const opens = 'center';
        const momentDateToday = momentService.getMoment();
        const ranges = {
            "Today": [momentDateToday, momentDateToday],
            "Yesterday": [momentService.getMomentDateDaysBefore(1), momentService.getMomentDateDaysBefore(1)],
            "Last 7 Days": [momentService.getMomentDateDaysBefore(6), momentDateToday],
            "Last 14 Days": [momentService.getMomentDateDaysBefore(13), momentDateToday],
            "Last 30 Days": [momentService.getMomentDateDaysBefore(29), momentDateToday],
            "This Week": [momentService.getMomentStartDateOfThisWeek(), momentService.getMomentEndDateOfThisWeek()],
            "Last Week": [momentService.getMomentStartDateOfLatestWeeks(1), momentService.getMomentEndDateOfLatestWeeks(1)],
            "This Month": [momentService.getMomentStartDateOfThisMonth(), momentService.getMomentEndDateOfThisMonth()],
            "Last Month": [momentService.getMomentStartDateOfLatestMonths(1), momentService.getMomentEndDateOfLatestMonths(1)],
        };
        spyOn(underTest, 'getDateRanges').and.returnValue(ranges);
        spyOn(momentService, 'getMomentDate').and.callFake(date => {
            return moment(date);
        });
        spyOn(momentService, 'getMomentOfAfterMonths').and.returnValue(moment(endDate));
        spyOn(momentService, 'generateDateRange').and.returnValue('Jan 01, 2018 ~ Jan 31, 2018');

        // when
        const actual = underTest.generateOptionsTopPage(startDate, endDate, alwaysShowCalendars, showCustomRangeLabel, opens);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.minDate.format()).toBe(moment(reportMinDate).format());
        expect(actualOptions.maxDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.dateLimit.days).toBe(180);
        expect(actualOptions.ranges).toEqual(ranges);
        expect(actualOptions.opens).toBe(opens);
        expect(actualOptions.buttonClasses).toEqual(['btn']);
        expect(actualOptions.format).toBe(momentService.defaultDateFormat);
        expect(actualOptions.separator).toBe(momentService.dateRangeSeparator);
        expect(actualOptions.locale.format).toBe(momentService.longDateFormat);
        expect(actualOptions.alwaysShowCalendars).toBe(alwaysShowCalendars);
        expect(actualOptions.showCustomRangeLabel).toBe(showCustomRangeLabel);
        expect(actualOptions.linkedCalendars).toBe(false);
        expect(actual.range).toBe('Jan 01, 2018 ~ Jan 31, 2018');
    });

});

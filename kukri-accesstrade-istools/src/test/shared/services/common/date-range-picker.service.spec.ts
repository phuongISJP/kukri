import {inject, TestBed} from '@angular/core/testing';
import {DateRangePickerService, MomentService} from '../../../../app';
import * as moment from 'moment';

describe('DateRangePickerService Test', () => {
    const reportMinDate = '2013-01-01';
    const dailyReportMaxDays = 180;
    const monthlyReportMaxDays = 365;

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

    it('Method generateOptions SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const today = '2018-03-01';
        const maxDate = '2018-05-01';
        spyOn(momentService, 'getMoment').and.callFake(function () {
            return moment(today);
        });
        spyOn(momentService, 'getMomentOfAfterMonths').and.callFake(function () {
            return moment(maxDate);
        });

        // when
        const actual = underTest.generateOptions(startDate, endDate, dailyReportMaxDays);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.minDate.format()).toBe(moment(reportMinDate).format());
        expect(actualOptions.maxDate.format()).toBe(moment(maxDate).format());
        expect(actualOptions.dateLimit.days).toBe(dailyReportMaxDays);
        expect(actualOptions.ranges.Today[0].format()).toBe(moment(today).format());
        expect(actualOptions.ranges.Today[1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges.Yesterday[0].format()).toBe(moment('2018-02-28').format());
        expect(actualOptions.ranges.Yesterday[1].format()).toBe(moment('2018-02-28').format());
        expect(actualOptions.ranges['Last 7 Days'][0].format()).toBe(moment('2018-02-23').format());
        expect(actualOptions.ranges['Last 7 Days'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['Last 14 Days'][0].format()).toBe(moment('2018-02-16').format());
        expect(actualOptions.ranges['Last 14 Days'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['Last 30 Days'][0].format()).toBe(moment('2018-01-31').format());
        expect(actualOptions.ranges['Last 30 Days'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['This Week'][0].format()).toBe(moment('2018-02-25').format());
        expect(actualOptions.ranges['This Week'][1].format()).toBe(moment('2018-03-03T23:59:59').format());
        expect(actualOptions.ranges['Last Week'][0].format()).toBe(moment('2018-02-18').format());
        expect(actualOptions.ranges['Last Week'][1].format()).toBe(moment('2018-02-24T23:59:59').format());
        expect(actualOptions.ranges['This Month'][0].format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.ranges['This Month'][1].format()).toBe(moment('2018-03-31T23:59:59').format());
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

    it('Method generateMonthRangePickerOptions SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const today = '2018-03-01';
        const maxDate = '2018-05-01';
        spyOn(momentService, 'getMoment').and.callFake(function () {
            return moment(today);
        });
        spyOn(momentService, 'getMomentOfAfterMonths').and.callFake(function () {
            return moment(maxDate);
        });

        // when
        const actual = underTest.generateMonthRangePickerOptions(startDate, endDate);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.minDate.format()).toBe(moment(reportMinDate).format());
        expect(actualOptions.maxDate.format()).toBe(moment(maxDate).format());
        expect(actualOptions.dateLimit.days).toBe(monthlyReportMaxDays);
        expect(actualOptions.ranges['Last 12 months'][0].format()).toBe(moment('2017-04-01').format());
        expect(actualOptions.ranges['Last 12 months'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['This Year'][0].format()).toBe(moment('2018-01-01').format());
        expect(actualOptions.ranges['This Year'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['Last Year'][0].format()).toBe(moment('2017-01-01').format());
        expect(actualOptions.ranges['Last Year'][1].format()).toBe(moment('2017-12-31T23:59:59').format());
        expect(actualOptions.opens).toBe('center');
        expect(actualOptions.buttonClasses).toEqual(['btn']);
        expect(actualOptions.format).toBe('YYYY-MM');
        expect(actualOptions.separator).toBe(' ~ ');
        expect(actualOptions.locale.format).toBe('MMM YYYY');
        expect(actualOptions.alwaysShowCalendars).toBe(false);
        expect(actual.range).toBe('Jan 2018 ~ Jan 2018');
    });

    it('Method generateDateSinglePickerOptions SHOULD return correct options WHEN called', () => {
        // given
        const date = '2018-03-01';
        const expectedDate = 'Mar 01, 2018';
        const previousPaymentDateAvailable = 30;
        const nextPaymentDateAvailable = 7;
        spyOn(momentService, 'getDateDaysBefore')
            .withArgs(previousPaymentDateAvailable, 'YYYY-MM-DD').and.returnValue('2018-02-01')
            .withArgs(nextPaymentDateAvailable, 'YYYY-MM-DD').and.returnValue('2018-03-08');
        spyOn(momentService, 'formatDate').and.returnValue(expectedDate)

        // when
        const actual = underTest.generateDateSinglePickerOptions(date, previousPaymentDateAvailable, nextPaymentDateAvailable);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions.singleDatePicker).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.endDate.format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.minDate).toBe('2018-02-01');
        expect(actualOptions.maxDate).toBe('2018-03-08');
        expect(actualOptions.locale.format).toBe('YYYY-MM-DD');
        expect(actual.date).toBe(expectedDate);
    });

    it('Method generateMonthRangePickerCampaignClosureOptions SHOULD return correct options WHEN called', () => {
        // given
        const startDate = '2018-01-01';
        const endDate = '2018-01-31';
        const today = '2018-03-01';
        const maxDate = '2018-05-01';
        spyOn(momentService, 'getMoment').and.callFake(function () {
            return moment(today);
        });
        spyOn(momentService, 'getMomentOfAfterMonths').and.callFake(function () {
            return moment(maxDate);
        });

        // when
        const actual = underTest.generateMonthRangePickerCampaignClosureOptions(startDate, endDate);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions).not.toBeNull();
        expect(actualOptions.autoApply).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment(startDate).format());
        expect(actualOptions.endDate.format()).toBe(moment(endDate).format());
        expect(actualOptions.minDate.format()).toBe(moment(reportMinDate).format());
        expect(actualOptions.maxDate.format()).toBe(moment(maxDate).format());
        expect(actualOptions.dateLimit.days).toBe(monthlyReportMaxDays);
        expect(actualOptions.ranges['Last 12 months'][0].format()).toBe(moment('2017-04-01').format());
        expect(actualOptions.ranges['Last 12 months'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['This Year'][0].format()).toBe(moment('2018-01-01').format());
        expect(actualOptions.ranges['This Year'][1].format()).toBe(moment(today).format());
        expect(actualOptions.ranges['Last Year'][0].format()).toBe(moment('2017-01-01').format());
        expect(actualOptions.ranges['Last Year'][1].format()).toBe(moment('2017-12-31T23:59:59').format());
        expect(actualOptions.opens).toBe('center');
        expect(actualOptions.buttonClasses).toEqual(['btn']);
        expect(actualOptions.format).toBe('YYYY-MM');
        expect(actualOptions.separator).toBe(' ~ ');
        expect(actualOptions.locale.format).toBe('MMM YYYY');
        expect(actualOptions.alwaysShowCalendars).toBe(false);
        expect(actual.range).toBe('Jan 2018 ~ Jan 2018');
    });

    it('Method generateDateSinglePickerCampaignClosureOptions SHOULD return correct options WHEN called', () => {
        // given
        const date = '2018-03-01';
        const expectedDate = '01/03/2018';
        const dateFormat = 'DD/MM/YYYY';
        const today = new Date();
        let yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);
        const currentDate = moment(yesterday).format('DD/MM/YYYY');

        // when
        const actual = underTest.generateDateSinglePickerCampaignClosureOptions(date, dateFormat);

        // then
        expect(actual).not.toBeNull();
        const actualOptions = actual.options;
        expect(actualOptions.singleDatePicker).toBe(true);
        expect(actualOptions.startDate.format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.endDate.format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.minDate.format()).toBe(moment('2018-03-01').format());
        expect(actualOptions.maxDate).toBe(currentDate);
        expect(actualOptions.locale.format).toBe(dateFormat);
        expect(actual.date).toBe(expectedDate);
    });
});

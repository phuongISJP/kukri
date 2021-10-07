import { TestBed, inject } from '@angular/core/testing';
import { DateRangePickerService, MomentService } from '../../../../app';
import * as moment from 'moment';

describe('DateRangePickerService Test', () => {
  const reportMinDate = '2013-01-01';
  const dailyReportMaxDays = 180;
  const monthlyReportMaxDays = 365;

  let underTest: DateRangePickerService;
  let momentService: MomentService;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [ DateRangePickerService, MomentService ]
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

      spyOn(momentService, 'getMoment').and.callFake(function() {
          return moment(today);
      });

      // when
      const actual = underTest.generateDateRangePickerAiOptimizerOptions(startDate, endDate, periodFrom ,periodTo);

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
});

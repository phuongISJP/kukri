import { TestBed, inject } from '@angular/core/testing';
import { MomentService } from './moment.service';
import { ReflectiveInjector } from '@angular/core';
import * as moment from 'moment';

describe('MomentService Test', () => {
  let underTest: MomentService;
  let now: moment.Moment;

  beforeEach(() => {
     TestBed.configureTestingModule({
         providers: [MomentService]
     });
     now = moment('2018-08-25T00:00:00');
  });

  beforeEach(inject([MomentService], (momentService: MomentService) => {
      underTest = momentService;
      spyOn(underTest, 'getMoment').and.returnValue(now);
  }));
  
  it('#getMomentDateToday should return correct unix time when called', () => {
      // given
      let expected = now.unix();

      // when
      let actual = underTest.getUnixTimeInSeconds();

      // then
      assert(actual, expected);
  });

  it('#generateDateRange should return correct date range when called', () => {
      // given
      let startDate = '2018-01-01';
      let endDate = '2018-01-31';
      let dateFormat = 'YYYY/MM/DD';
      let expected = '2018/01/01 ~ 2018/01/31';

      // when
      let actual = underTest.generateDateRange(startDate, endDate, dateFormat);

      // then
      assert(actual, expected);
  });

  it('#formatDate should return date by default format when called', () => {
      // given
      let expected = '2018-08-25';

      // when
      let actual = underTest.formatDate(now);

      // then
      assert(actual, expected);
  });

  it('#formatDate should return date by given format when called', () => {
      // given
      let expected = 'Aug 25, 2018';
      let format = 'MMM DD, YYYY';

      // when
      let actual = underTest.formatDate(now, format);

      // then
      assert(actual, expected);
  });

  it('#formatMonth should return month by default format when called', () => {
      // given
      let expected = '2018-08';

      // when
      let actual = underTest.formatMonth(now);

      // then
      assert(actual, expected);
  });

  it('#formatMonth should return month by given format when called', () => {
      // given
      let expected = 'Aug, 2018';
      let format = 'MMM, YYYY';

      // when
      let actual = underTest.formatMonth(now, format);

      // then
      assert(actual, expected);
  });

  it('#getStartDateOfMonth should return correct date when called', () => {
      // given
      let month = '2018-01';
      let expected = '2018-01-01'

      // when
      let actual = underTest.getStartDateOfMonth(month);

      // then
      assert(actual, expected);
  });

  it('#getDateToday should return correct date when called', () => {
      // given
      let expected = '2018-08-25';

      // when
      let actual = underTest.getDateToday();

      // then
      assert(actual, expected);
  });

  it('#getDateDaysBefore should return correct date when called', () => {
      // given
      let numberOfDaysBefore = 1;
      let expected = '2018-08-24';

      // when
      let actual = underTest.getDateDaysBefore(numberOfDaysBefore);

      // then
      assert(actual, expected);
  });

  it('#getMomentDateDaysBefore should return correct moment when called', () => {
      // given
      let numberOfDaysBefore = 1;
      let expected = moment('2018-08-24')
      
      // when
      let actual = underTest.getMomentDateDaysBefore(numberOfDaysBefore);
      
      // then
      assert(actual.format(), expected.format());
  });
  
  it('#getMomentStartDateOfThisWeek should return correct moment when called', () => {
      // given
      let expected = moment('2018-08-19');
      
      // when
      let actual = underTest.getMomentStartDateOfThisWeek();
      
      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentEndDateOfThisWeek should return correct moment when called', () => {
      // given
      let expected = moment('2018-08-25');
      
      // when
      let actual = underTest.getMomentEndDateOfThisWeek();
      
      // then
      assert(actual.date(), expected.date());
  });

  it('#getMomentStartDateOfLatestWeeks should return correct moment when called', () => {
      // given
      let numberOfLatestWeeks = 1;
      let expected = moment('2018-08-12');
      
      // when
      let actual = underTest.getMomentStartDateOfLatestWeeks(numberOfLatestWeeks);
      
      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentEndDateOfLatestWeeks should return correct moment when called', () => {
      // given
      let numberOfLatestWeeks = 1;
      let expected = moment('2018-08-18T23:59:59');
      
      // when
      let actual = underTest.getMomentEndDateOfLatestWeeks(numberOfLatestWeeks);
      
      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentStartDateOfThisMonth should return correct moment when called', () => {
      // given
      let expected = moment('2018-08-01');
      
      // when
      let actual = underTest.getMomentStartDateOfThisMonth();
      
      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentEndDateOfThisMonth should return correct moment when called', () => {
      // given
      let expected = moment('2018-08-31T23:59:59');
      
      // when
      let actual = underTest.getMomentEndDateOfThisMonth();
      
      // then
      assert(actual.format(), expected.format());
  });

  it('#getEndDateOfMonthByGivenDate should return correct moment when called', () => {
      // given
      let date = '2018-08-03';
      let expected = '2018-08-31';
      
      // when
      let actual = underTest.getEndDateOfMonthByGivenDate(date);
      
      // then
      assert(actual, expected);
  });

  it('#getMomentStartDateOfLatestMonths should return correct moment when called', () => {
      // given
      let numberOfLatestMonths = 1;
      let expected = moment('2018-07-01');

      // when
      let actual = underTest.getMomentStartDateOfLatestMonths(numberOfLatestMonths);

      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentEndDateOfLatestMonths should return correct moment when called', () => {
      // given
      let numberOfLatestMonths = 1;
      let expected = moment('2018-07-31T23:59:59');

      // when
      let actual = underTest.getMomentEndDateOfLatestMonths(numberOfLatestMonths);

      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentStartDateOfThisYear should return correct moment when called', () => {
      // given
      let expected = moment('2018-01-01');

      // when
      let actual = underTest.getMomentStartDateOfThisYear();

      // then
      assert(actual.format(), expected.format());
  });

  it('#getMomentEndDateOfThisYear should return correct moment when called', () => {
      // given
      let expected = moment('2018-12-31T23:59:59');

      // when
      let actual = underTest.getMomentEndDateOfThisYear();

      // then
      assert(actual.format(), expected.format());
  });
  
  it('#getMomentStartDateOfLatestYears should return correct moment when called', () => {
      // given
      let numberOfLatestYears = 1;
      let expected = moment('2017-01-01');

      // when
      let actual = underTest.getMomentStartDateOfLatestYears(numberOfLatestYears);

      // then
      assert(actual.format(), expected.format());
  });
  
  it('#getMomentEndDateOfLatestYears should return correct moment when called', () => {
      // given
      let numberOfLatestYears = 1;
      let expected = moment('2017-12-31T23:59:59');

      // when
      let actual = underTest.getMomentEndDateOfLatestYears(numberOfLatestYears);

      // then
      assert(actual.format(), expected.format());
  });
  
  it('#getMonthMonthsBefore should return correct month when called', () => {
      // given
      let numberOfMonthsBefore = 1;
      let expected = '2018-07';
      
      // when
      let actual = underTest.getMonthMonthsBefore(numberOfMonthsBefore);
      
      // then
      assert(actual, expected);
  });

  it('#getMonthToday should return correct month when called', () => {
      // given
      let expected = '2018-08';
      
      // when
      let actual = underTest.getMonthToday();
      
      // then
      assert(actual, expected);
  });

  it('#getMonthOfDateWithFormat should return correct month when called', () => {
      // given
      let date = '2018-03';
      let monthFormat = 'MMM YYYY';
      let expected = 'Mar 2018';
      
      // when
      let actual = underTest.getMonthOfDateWithFormat(date, monthFormat);
      
      // then
      assert(actual, expected);
  });

  it('#getMoment should return moment when called()', () => {
      // when
      let actual = underTest.getMoment();
      
      // then
      expect(actual).not.toBeNull();
  });

  it('#getMomentDate should return moment when called()', () => {
      // given
      let date = '2018-01-03';

      // when
      let actual = underTest.getMomentDate(date);

      // then
      expect(actual).not.toBeNull();
      expect(actual.year()).toBe(2018);
      expect(actual.month()).toBe(0);
      expect(actual.date()).toBe(3);
  });
});

function assert(actual: any, expected: any) {
    expect(actual).not.toBeNull();
    expect(actual).toBe(expected);
}
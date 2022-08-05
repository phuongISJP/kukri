import { TestBed, inject } from '@angular/core/testing';
import { MomentService } from '../../../../app';
import { Assert } from '../../../assert';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

describe('MomentService Test', () => {
  let underTest: MomentService;
  let now: moment.Moment;
  const zoneId = 'Asia/Ho_Chi_Minh';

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

  it('Method getUnixTimeInSeconds SHOULD return correct unix time WHEN called', () => {
      // given
      const expected = now.unix();

      // when
      const actual = underTest.getUnixTimeInSeconds();

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method generateDateRange SHOULD return correct date range WHEN called', () => {
      // given
      const startDate = '2018-01-01';
      const endDate = '2018-01-31';
      const dateFormat = 'YYYY/MM/DD';
      const expected = '2018/01/01 ~ 2018/01/31';

      // when
      const actual = underTest.generateDateRange(startDate, endDate, dateFormat);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method formatDate SHOULD return date by default format WHEN called', () => {
      // given
      const expected = '2018-08-25';

      // when
      const actual = underTest.formatDate(now);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method formatDate SHOULD return date by given format WHEN called', () => {
      // given
      const expected = 'Aug 25, 2018';
      const format = 'MMM DD, YYYY';

      // when
      const actual = underTest.formatDate(now, format);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method formatMonth SHOULD return month by default format WHEN called', () => {
      // given
      const expected = '2018-08';

      // when
      const actual = underTest.formatMonth(now);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method formatMonth SHOULD return month by given format WHEN called', () => {
      // given
      const expected = 'Aug, 2018';
      const format = 'MMM, YYYY';

      // when
      const actual = underTest.formatMonth(now, format);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getStartDateOfMonth SHOULD return correct date WHEN called', () => {
      // given
      const month = '2018-01';
      const expected = '2018-01-01';

      // when
      const actual = underTest.getStartDateOfMonth(month);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getDateToday SHOULD return correct date WHEN called', () => {
      // given
      const expected = '2018-08-25';

      // when
      const actual = underTest.getDateToday();

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getDateDaysBefore SHOULD return correct date WHEN called', () => {
      // given
      const numberOfDaysBefore = 1;
      const expected = '2018-08-24';

      // when
      const actual = underTest.getDateDaysBefore(numberOfDaysBefore);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getMomentDateDaysBefore SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfDaysBefore = 1;
      const expected = moment('2018-08-24');

      // when
      const actual = underTest.getMomentDateDaysBefore(numberOfDaysBefore);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentStartDateOfThisWeek SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-08-19');

      // when
      const actual = underTest.getMomentStartDateOfThisWeek();

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfThisWeek SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-08-25');

      // when
      const actual = underTest.getMomentEndDateOfThisWeek();

      // then
      Assert.assertSame(expected.date(), actual.date());
  });

  it('Method getMomentStartDateOfLatestWeeks SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestWeeks = 1;
      const expected = moment('2018-08-12');

      // when
      const actual = underTest.getMomentStartDateOfLatestWeeks(numberOfLatestWeeks);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfLatestWeeks SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestWeeks = 1;
      const expected = moment('2018-08-18T23:59:59');

      // when
      const actual = underTest.getMomentEndDateOfLatestWeeks(numberOfLatestWeeks);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentStartDateOfThisMonth SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-08-01');

      // when
      const actual = underTest.getMomentStartDateOfThisMonth();

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfThisMonth SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-08-31T23:59:59');

      // when
      const actual = underTest.getMomentEndDateOfThisMonth();

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getEndDateOfMonthByGivenDate SHOULD return correct moment WHEN called', () => {
      // given
      const date = '2018-08-03';
      const expected = '2018-08-31';

      // when
      const actual = underTest.getEndDateOfMonthByGivenDate(date);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getMomentStartDateOfLatestMonths SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestMonths = 1;
      const expected = moment('2018-07-01');

      // when
      const actual = underTest.getMomentStartDateOfLatestMonths(numberOfLatestMonths);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfLatestMonths SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestMonths = 1;
      const expected = moment('2018-07-31T23:59:59');

      // when
      const actual = underTest.getMomentEndDateOfLatestMonths(numberOfLatestMonths);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentStartDateOfThisYear SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-01-01');

      // when
      const actual = underTest.getMomentStartDateOfThisYear();

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfThisYear SHOULD return correct moment WHEN called', () => {
      // given
      const expected = moment('2018-12-31T23:59:59');

      // when
      const actual = underTest.getMomentEndDateOfThisYear();

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentStartDateOfLatestYears SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestYears = 1;
      const expected = moment('2017-01-01');

      // when
      const actual = underTest.getMomentStartDateOfLatestYears(numberOfLatestYears);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMomentEndDateOfLatestYears SHOULD return correct moment WHEN called', () => {
      // given
      const numberOfLatestYears = 1;
      const expected = moment('2017-12-31T23:59:59');

      // when
      const actual = underTest.getMomentEndDateOfLatestYears(numberOfLatestYears);

      // then
      Assert.assertSame(expected.format(), actual.format());
  });

  it('Method getMonthMonthsBefore SHOULD return correct month WHEN called', () => {
      // given
      const numberOfMonthsBefore = 1;
      const expected = '2018-07';

      // when
      const actual = underTest.getMonthMonthsBefore(numberOfMonthsBefore);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getMonthToday SHOULD return correct month WHEN called', () => {
      // given
      const expected = '2018-08';

      // when
      const actual = underTest.getMonthToday();

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getMonthOfDateWithFormat SHOULD return correct month WHEN called', () => {
      // given
      const date = '2018-03';
      const monthFormat = 'MMM YYYY';
      const expected = 'Mar 2018';

      // when
      const actual = underTest.getMonthOfDateWithFormat(date, monthFormat);

      // then
      Assert.assertSame(expected, actual);
  });

  it('Method getMoment SHOULD return moment WHEN called()', () => {
      // when
      const actual = underTest.getMoment();

      // then
      expect(actual).not.toBeNull();
  });
  
  it( "Method getMomentOfNextMonth SHOULD return correct moment WHEN called()", () => {
      // given
      const numberOfMonthsAfter: number = 2;
      const expectedDate = moment('2018-10-25T00:00:00');

      // when
      const actual = underTest.getMomentOfAfterMonths( numberOfMonthsAfter );

      // then
      expect( actual ).not.toBeNull();
      Assert.assertSame( expectedDate.format(), actual.format());
  });

  it('Method getMomentDate SHOULD return moment WHEN called()', () => {
      // given
      const date = '2018-01-03';

      // when
      const actual = underTest.getMomentDate(date);

      // then
      expect(actual).not.toBeNull();
      expect(actual.year()).toBe(2018);
      expect(actual.month()).toBe(0);
      expect(actual.date()).toBe(3);
  });

  it('Method addDays SHOULD return correct date WHEN called', () => {
      // given
      const date: string = '2018-01-01';
      const duration: number = 1;
      const expectedDate = momentTz.parseZone("2018-01-02T00:00:00+07:00");

      // when
      const actual = underTest.addDays(date, zoneId, duration);

      // then
      expect(actual).not.toBeNull();
      expect(actual.format()).toBe(expectedDate.format());
  });
  
  it( 'Method changeDateFormatFor SHOULD return correct date WHEN called', () => {
      // given
      const date = '2018-03-10';
      const monthFormat = 'YYYY-MM-DDTHH:mm:ssZZ';
      const expected = '2018-03-10T00:00:00+0700';

      // when
      const actual = underTest.changeDateFormatFor( date, zoneId );
     
      // then
      Assert.assertSame( expected, actual );
  });

  it('Method getStartOfMonthsUtcBy SHOULD return correct date WHEN called', () => {
    // given
    const date: string = '2018-01';
    const expectedDate = momentTz.parseZone("2018-01-01T00:00:00Z");

    // when
    const actual = underTest.getStartOfMonthsUtcBy(date);

    // then
    expect(actual).not.toBeNull();
    expect(actual.format()).toBe(expectedDate.format());
  });

  it('Method getEndOfMonthsUtcBy SHOULD return correct date WHEN called', () => {
    // given
    const date: string = '2018-01';
    const expectedDate = momentTz.parseZone("2018-01-31T23:59:59Z");

    // when
    const actual = underTest.getEndOfMonthsUtcBy(date);

    // then
    expect(actual).not.toBeNull();
    expect(actual.format()).toBe(expectedDate.format());
  });

  it('Method getEndDateOfMonthByGivenDateFormat SHOULD return correct moment WHEN called', () => {
    // given
    const date = '2018-08-03';
    const expected = '31/08/2018';
    const dateFormat = 'DD/MM/YYYY';

    // when
    const actual = underTest.getEndDateOfMonthByGivenDateFormat(date, dateFormat);

    // then
    Assert.assertSame(expected, actual);
  });

  it('Method getMomentDateStringFormat SHOULD return correct moment WHEN called', () => {
    // given
    const date = '2022-06-01 00:00:00';
    const dateFormat = 'YYYY-MM-DD HH:mm:ss';
    const expected = moment(date, dateFormat)

    // when
    const actual = underTest.getMomentDateStringFormat(date, dateFormat);
    console.log(expected);
    console.log(actual);
    // then
    expect(expected).toEqual(actual);
  });

});

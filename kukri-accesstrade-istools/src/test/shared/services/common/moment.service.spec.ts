import { TestBed, inject } from '@angular/core/testing';
import { MomentService } from '../../../../app';
import { Assert } from '../../../assert';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

describe( 'MomentService Test', () => {
    let underTest: MomentService;
    let now: moment.Moment;
    let zoneId = 'Asia/Ho_Chi_Minh';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [MomentService]
        });
        now = moment( '2018-08-25T00:00:00' );
    });

    beforeEach( inject( [MomentService], ( momentService: MomentService ) => {
        underTest = momentService;
        spyOn( underTest, 'getMoment' ).and.returnValue( now );
    }) );

    it( 'Method getUnixTimeInSeconds SHOULD return correct unix time WHEN called', () => {
        // given
        let expected = now.unix();

        // when
        let actual = underTest.getUnixTimeInSeconds();

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method generateDateRange SHOULD return correct date range WHEN called', () => {
        // given
        let startDate = '2018-01-01';
        let endDate = '2018-01-31';
        let dateFormat = 'YYYY/MM/DD';
        let expected = '2018/01/01 ~ 2018/01/31';

        // when
        let actual = underTest.generateDateRange( startDate, endDate, dateFormat );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method formatDate SHOULD return date by default format WHEN called', () => {
        // given
        let expected = '2018-08-25';

        // when
        let actual = underTest.formatDate( now );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method formatDate SHOULD return date by given format WHEN called', () => {
        // given
        let expected = 'Aug 25, 2018';
        let format = 'MMM DD, YYYY';

        // when
        let actual = underTest.formatDate( now, format );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method formatMonth SHOULD return month by default format WHEN called', () => {
        // given
        let expected = '2018-08';

        // when
        let actual = underTest.formatMonth( now );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method formatMonth SHOULD return month by given format WHEN called', () => {
        // given
        let expected = 'Aug, 2018';
        let format = 'MMM, YYYY';

        // when
        let actual = underTest.formatMonth( now, format );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getStartDateOfMonth SHOULD return correct date WHEN called', () => {
        // given
        let month = '2018-01';
        let expected = '2018-01-01';

        // when
        let actual = underTest.getStartDateOfMonth( month );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getDateToday SHOULD return correct date WHEN called', () => {
        // given
        let expected = '2018-08-25';

        // when
        let actual = underTest.getDateToday();

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getDateDaysBefore SHOULD return correct date WHEN called', () => {
        // given
        let numberOfDaysBefore = 1;
        let expected = '2018-08-24';

        // when
        let actual = underTest.getDateDaysBefore( numberOfDaysBefore );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getMomentDateDaysBefore SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfDaysBefore = 1;
        let expected = moment( '2018-08-24' );

        // when
        let actual = underTest.getMomentDateDaysBefore( numberOfDaysBefore );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentStartDateOfThisWeek SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-08-19' );

        // when
        let actual = underTest.getMomentStartDateOfThisWeek();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfThisWeek SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-08-25' );

        // when
        let actual = underTest.getMomentEndDateOfThisWeek();

        // then
        Assert.assertSame( expected.date(), actual.date() );
    });

    it( 'Method getMomentStartDateOfLatestWeeks SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestWeeks = 1;
        let expected = moment( '2018-08-12' );

        // when
        let actual = underTest.getMomentStartDateOfLatestWeeks( numberOfLatestWeeks );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfLatestWeeks SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestWeeks = 1;
        let expected = moment( '2018-08-18T23:59:59' );

        // when
        let actual = underTest.getMomentEndDateOfLatestWeeks( numberOfLatestWeeks );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentStartDateOfThisMonth SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-08-01' );

        // when
        let actual = underTest.getMomentStartDateOfThisMonth();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfThisMonth SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-08-31T23:59:59' );

        // when
        let actual = underTest.getMomentEndDateOfThisMonth();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getEndDateOfMonthByGivenDate SHOULD return correct moment WHEN called', () => {
        // given
        let date = '2018-08-03';
        let expected = '2018-08-31';

        // when
        let actual = underTest.getEndDateOfMonthByGivenDate( date );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getMomentStartDateOfLatestMonths SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestMonths = 1;
        let expected = moment( '2018-07-01' );

        // when
        let actual = underTest.getMomentStartDateOfLatestMonths( numberOfLatestMonths );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfLatestMonths SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestMonths = 1;
        let expected = moment( '2018-07-31T23:59:59' );

        // when
        let actual = underTest.getMomentEndDateOfLatestMonths( numberOfLatestMonths );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentStartDateOfThisYear SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-01-01' );

        // when
        let actual = underTest.getMomentStartDateOfThisYear();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfThisYear SHOULD return correct moment WHEN called', () => {
        // given
        let expected = moment( '2018-12-31T23:59:59' );

        // when
        let actual = underTest.getMomentEndDateOfThisYear();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentStartDateOfLatestYears SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestYears = 1;
        let expected = moment( '2017-01-01' );

        // when
        let actual = underTest.getMomentStartDateOfLatestYears( numberOfLatestYears );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMomentEndDateOfLatestYears SHOULD return correct moment WHEN called', () => {
        // given
        let numberOfLatestYears = 1;
        let expected = moment( '2017-12-31T23:59:59' );

        // when
        let actual = underTest.getMomentEndDateOfLatestYears( numberOfLatestYears );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( 'Method getMonthMonthsBefore SHOULD return correct month WHEN called', () => {
        // given
        let numberOfMonthsBefore = 1;
        let expected = '2018-07';

        // when
        let actual = underTest.getMonthMonthsBefore( numberOfMonthsBefore );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getMonthToday SHOULD return correct month WHEN called', () => {
        // given
        let expected = '2018-08';

        // when
        let actual = underTest.getMonthToday();

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getMonthOfDateWithFormat SHOULD return correct month WHEN called', () => {
        // given
        let date = '2018-03';
        let monthFormat = 'MMM YYYY';
        let expected = 'Mar 2018';

        // when
        let actual = underTest.getMonthOfDateWithFormat( date, monthFormat );

        // then
        Assert.assertSame( expected, actual );
    });

    it( 'Method getMoment SHOULD return moment WHEN called()', () => {
        // when
        let actual = underTest.getMoment();

        // then
        expect( actual ).not.toBeNull();
    });

    it( 'Method getMomentDate SHOULD return moment WHEN called()', () => {
        // given
        let date = '2018-01-03';

        // when
        let actual = underTest.getMomentDate( date );

        // then
        expect( actual ).not.toBeNull();
        expect( actual.year() ).toBe( 2018 );
        expect( actual.month() ).toBe( 0 );
        expect( actual.date() ).toBe( 3 );
    });

    it( 'Method addDays SHOULD return correct date WHEN called', () => {
        // given
        let date: string = '2018-01-01';
        let duration: number = 1;
        let expectedDate = momentTz.parseZone( "2018-01-02T00:00:00+07:00" );

        // when
        let actual = underTest.addDays( date, zoneId ,  duration );

        // then
        expect( actual ).not.toBeNull();
        expect( actual.format() ).toBe( expectedDate.format() );
    });
});

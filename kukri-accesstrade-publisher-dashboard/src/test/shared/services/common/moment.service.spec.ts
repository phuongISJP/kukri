import { inject, TestBed } from "@angular/core/testing";
import { MomentService } from "../../../../app";
import { Assert } from "../../../assert";
import * as moment from "moment";
import * as momentTz from "moment-timezone";

describe( "MomentService Test", () => {
    let underTest: MomentService;
    let now: moment.Moment;
    const zoneId = "Asia/Ho_Chi_Minh";

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [MomentService]
        });
        if (momentTz && momentTz.tz && momentTz.tz.setDefault) {
            momentTz.tz.setDefault('Asia/Tokyo');
        }
        now = moment( "2018-08-25T12:34:56" );
    });

    beforeEach( inject( [MomentService], ( momentService: MomentService ) => {
        underTest = momentService;
        spyOn( underTest, "getMoment" ).and.returnValue( now );
        
        spyOn( now, 'subtract' ).and.callFake((amount: any, unit: any) => {
            const result = moment( "2018-08-25T12:34:56" ).subtract( amount, unit );
            spyOn( result, 'startOf' ).and.returnValue( result );
            spyOn( result, 'endOf' ).and.returnValue( result );
            spyOn( result, 'format' ).and.callThrough();
            return result;
        });
        spyOn( now, 'startOf' ).and.callFake((unit: any) => {
            const result = moment( "2018-08-25T12:34:56" ).startOf( unit );
            spyOn( result, 'format' ).and.callThrough();
            return result;
        });
        spyOn( now, 'endOf' ).and.callFake((unit: any) => {
            const result = moment( "2018-08-25T12:34:56" ).endOf( unit );
            spyOn( result, 'format' ).and.callThrough();
            return result;
        });
        spyOn( now, 'add' ).and.callFake((amount: any, unit: any) => {
            const result = moment( "2018-08-25T12:34:56" ).add( amount, unit );
            spyOn( result, 'format' ).and.callThrough();
            return result;
        });
        spyOn( now, 'format' ).and.callThrough();
        spyOn( now, 'unix' ).and.returnValue( 1535111696 );
        spyOn( now, 'date' ).and.returnValue( 25 );
        spyOn( now, 'year' ).and.returnValue( 2018 );
        spyOn( now, 'month' ).and.returnValue( 7 );
    }) );

    it( "Method getUnixTimeInSeconds SHOULD return correct unix time WHEN called", () => {
        // given
        const expected = now.unix();

        // when
        const actual = underTest.getUnixTimeInSeconds();

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method generateDateRange SHOULD return correct date range WHEN called", () => {
        // given
        const startDate = "2018-01-01";
        const endDate = "2018-01-31";
        const dateFormat = "YYYY/MM/DD";
        const expected = "2018/01/01 ~ 2018/01/31";

        // when
        const actual = underTest.generateDateRange( startDate, endDate, dateFormat );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method formatDate SHOULD return date by default format WHEN called", () => {
        // given
        const expected = "2018-08-25";

        // when
        const actual = underTest.formatDate( now );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method formatDate SHOULD return date by given format WHEN called", () => {
        // given
        const format = "MMM DD, YYYY";
        const expected = now.format(format);

        // when
        const actual = underTest.formatDate( now, format );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method formatMonth SHOULD return month by default format WHEN called", () => {
        // given
        const expected = now.format("YYYY-MM");

        // when
        const actual = underTest.formatMonth( now );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method formatMonth SHOULD return month by given format WHEN called", () => {
        // given
        const format = "MMM, YYYY";
        const expected = now.format(format);

        // when
        const actual = underTest.formatMonth( now, format );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getStartDateOfMonth SHOULD return correct date WHEN called", () => {
        // given
        const month = "2018-01";
        const expected = "2018-01-01";

        // when
        const actual = underTest.getStartDateOfMonth( month );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getDateToday SHOULD return correct date WHEN called", () => {
        // given
        const expected = "2018-08-25";

        // when
        const actual = underTest.getDateToday();

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getDateTimeToday SHOULD return correct date WHEN called", () => {
        // given
        const expected = now.format("YYYY-MM-DD HH:mm:ss");

        // when
        const actual = underTest.getDateTimeToday();

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getDateDaysBefore SHOULD return correct date WHEN called", () => {
        // given
        const numberOfDaysBefore = 1;
        const expected = now.subtract(numberOfDaysBefore, 'days').format("YYYY-MM-DD");

        // when
        const actual = underTest.getDateDaysBefore( numberOfDaysBefore );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getMomentDateDaysBefore SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfDaysBefore = 1;
        const expected = now.subtract(numberOfDaysBefore, 'days');

        // when
        const actual = underTest.getMomentDateDaysBefore( numberOfDaysBefore );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentStartDateOfThisWeek SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().startOf('week');

        // when
        const actual = underTest.getMomentStartDateOfThisWeek();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfThisWeek SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().endOf('week');

        // when
        const actual = underTest.getMomentEndDateOfThisWeek();

        // then
        Assert.assertSame( expected.date(), actual.date() );
    });

    it( "Method getMomentStartDateOfLatestWeeks SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestWeeks = 1;
        const expected = now.clone().subtract(numberOfLatestWeeks, 'weeks').startOf('week');

        // when
        const actual = underTest.getMomentStartDateOfLatestWeeks( numberOfLatestWeeks );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfLatestWeeks SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestWeeks = 1;
        const expected = now.clone().subtract(numberOfLatestWeeks, 'weeks').endOf('week');

        // when
        const actual = underTest.getMomentEndDateOfLatestWeeks( numberOfLatestWeeks );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentStartDateOfThisMonth SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().startOf('month');

        // when
        const actual = underTest.getMomentStartDateOfThisMonth();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfThisMonth SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().endOf('month');

        // when
        const actual = underTest.getMomentEndDateOfThisMonth();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getEndDateOfMonthByGivenDate SHOULD return correct moment WHEN called", () => {
        // given
        const date = "2018-08-03";
        const expected = "2018-08-31";

        // when
        const actual = underTest.getEndDateOfMonthByGivenDate( date );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getMomentStartDateOfLatestMonths SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestMonths = 1;
        const expected = now.clone().subtract(numberOfLatestMonths, 'months').startOf('month');

        // when
        const actual = underTest.getMomentStartDateOfLatestMonths( numberOfLatestMonths );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfLatestMonths SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestMonths = 1;
        const expected = now.clone().subtract(numberOfLatestMonths, 'months').endOf('month');

        // when
        const actual = underTest.getMomentEndDateOfLatestMonths( numberOfLatestMonths );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentStartDateOfThisYear SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().startOf('year');

        // when
        const actual = underTest.getMomentStartDateOfThisYear();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfThisYear SHOULD return correct moment WHEN called", () => {
        // given
        const expected = now.clone().endOf('year');

        // when
        const actual = underTest.getMomentEndDateOfThisYear();

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentStartDateOfLatestYears SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestYears = 1;
        const expected = now.clone().subtract(numberOfLatestYears, 'years').startOf('year');

        // when
        const actual = underTest.getMomentStartDateOfLatestYears( numberOfLatestYears );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMomentEndDateOfLatestYears SHOULD return correct moment WHEN called", () => {
        // given
        const numberOfLatestYears = 1;
        const expected = now.clone().subtract(numberOfLatestYears, 'years').endOf('year');

        // when
        const actual = underTest.getMomentEndDateOfLatestYears( numberOfLatestYears );

        // then
        Assert.assertSame( expected.format(), actual.format() );
    });

    it( "Method getMonthMonthsBefore SHOULD return correct month WHEN called", () => {
        // given
        const numberOfMonthsBefore = 1;
        const expected = now.subtract(numberOfMonthsBefore, 'months').format("YYYY-MM");

        // when
        const actual = underTest.getMonthMonthsBefore( numberOfMonthsBefore );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getMonthToday SHOULD return correct month WHEN called", () => {
        // given
        const expected = now.format("YYYY-MM");

        // when
        const actual = underTest.getMonthToday();

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method getMonthOfDateWithFormat SHOULD return correct month WHEN called", () => {
        // given
        const date = "2018-03";
        const monthFormat = "MMM YYYY";
        const expected = "Mar 2018";

        // when
        const actual = underTest.getMonthOfDateWithFormat( date, monthFormat );

        // then
        Assert.assertSame( expected, actual );
    });

    it( "Method addDays SHOULD return correct month WHEN called", () => {
        // given
        const date: string = "2018-01-01";
        const duration: number = 3;
        const expected: string = "2018-01-04";

        // when
        const actual = underTest.addDays( date, duration );

        // then
        expect( actual ).toBe( expected );
    });

    it( "Method getMomentDate SHOULD return moment WHEN called()", () => {
        // given
        const date = "2018-01-03";

        // when
        const actual = underTest.getMomentDate( date );

        // then
        expect( actual ).not.toBeNull();
        expect( actual.year() ).toBe( 2018 );
        expect( actual.month() ).toBe( 0 );
        expect( actual.date() ).toBe( 3 );
    });

    it( "Method addDaysWithTimezone SHOULD return correct date WHEN called", () => {
        // given
        const date: string = "2018-01-01";
        const duration: number = 1;
        const expectedDate = momentTz.parseZone( "2018-01-02T00:00:00+07:00" );

        // when
        const actual = underTest.addDaysWithTimezone( date, zoneId, duration );

        // then
        expect( actual ).not.toBeNull();
        expect( actual.format() ).toBe( expectedDate.format() );
    });

    it( "Method addMonthsWithTimezone SHOULD return correct date WHEN called", () => {
        // given
        const date: string = "2018-01-01";
        const duration: number = 1;
        const expectedDate = momentTz.parseZone( "2018-02-01T00:00:00+07:00" );

        // when
        const actual = underTest.addMonthsWithTimezone( date, zoneId, duration );

        // then
        expect( actual ).not.toBeNull();
        expect( actual.format() ).toBe( expectedDate.format() );
    });

    it( "Method getPeriodOfDays SHOULD return correct date WHEN called", () => {
        // given
        const startDate: string = "2018-01-01";
        const endDate: string = "2018-01-15";
        const expected: number = 14;

        // when
        const actual = underTest.getPeriodOfDays( startDate, endDate );

        // then
        expect( actual ).toBe( expected );
    });

    it( "Method getPeriodOfMonths SHOULD return correct date WHEN called", () => {
        // given
        const startDate: string = "2018-01-01";
        const endDate: string = "2018-03-31";
        const expected: number = 2;

        // when
        const actual = underTest.getPeriodOfMonths( startDate, endDate );

        // then
        expect( actual ).toBe( expected );
    });

    it( "Method getMoment SHOULD return moment WHEN called()", () => {
        // when
        const actual = underTest.getMoment();

        // then
        expect( actual ).not.toBeNull();
    });

    it( "Method getMomentOfNextMonth SHOULD return correct moment WHEN called()", () => {
        // given
        const numberOfMonthsAfter: number = 2;
        const expectedDate = moment('2018-10-25T12:34:56');

        // when
        const actual = underTest.getMomentOfAfterMonths( numberOfMonthsAfter );

        // then
        expect( actual ).not.toBeNull();
        Assert.assertSame( expectedDate.format(), actual.format());
    });

    it( "Method getMonthOfPreviousMonth SHOULD return correct month WHEN called", () => {
        // given
        const numberOfMonthsBefore: number = 2;
        const expected: string = now.subtract(numberOfMonthsBefore, 'months').format("MMMM");

        // when
        const actual = underTest.getMonthOfPreviousMonth( numberOfMonthsBefore, "MMMM" );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( "Method getDateTimeWithTimezone SHOULD return correct moment WHEN called()", () => {
        // given
        const zoneId = "Asia/Kuala_Lumpur";
        const expectedDateTime = momentTz.parseZone( '2018-08-25T11:34:56+08:00' );
        
        const mockTzMoment = jasmine.createSpyObj('moment', ['format']);
        mockTzMoment.format.and.returnValue( expectedDateTime.format() );
        
        // Create a mock moment object with tz method
        const mockMomentWithTz = jasmine.createSpyObj('moment', ['tz']);
        mockMomentWithTz.tz.and.returnValue( mockTzMoment );
        (underTest.getMoment as jasmine.Spy).and.returnValue( mockMomentWithTz );

        // when
        const actual = underTest.getDateTimeWithTimezone( zoneId );

        // then
        Assert.assertSame( expectedDateTime.format(), actual.format() );
    });

    it( 'Method compareIsBetweenTwoDates SHOULD return true WHEN targetDate is between fromDate and toDate', () => {
        // given
        const targetDate = '2023-04-03';
        const fromDate = '2018-08-25';
        const toDate = '2023-04-05';
        
        const mockMoment = jasmine.createSpyObj('moment', ['isSameOrAfter', 'isSameOrBefore']);
        mockMoment.isSameOrAfter.and.returnValue(true);
        mockMoment.isSameOrBefore.and.returnValue(true);
        spyOn( underTest, 'getMomentDate' ).and.returnValue( mockMoment );

        // when
        const actual = underTest.compareIsBetweenTwoDates(targetDate, fromDate, toDate);

        // then
        expect(actual).toBeTruthy();
    });

    it( 'Method compareIsBetweenTwoDates SHOULD return false WHEN targetDate is not between fromDate and toDate', () => {
        // given
        const targetDate = '2023-04-05';
        const fromDate = '2018-08-25';
        const toDate = '2023-04-03';
        
        const mockMoment = jasmine.createSpyObj('moment', ['isSameOrAfter', 'isSameOrBefore']);
        mockMoment.isSameOrAfter.and.returnValue(true);
        mockMoment.isSameOrBefore.and.returnValue(false);
        spyOn( underTest, 'getMomentDate' ).and.returnValue( mockMoment );

        // when
        const actual = underTest.compareIsBetweenTwoDates(targetDate, fromDate, toDate);

        // then
        expect(actual).toBeFalsy();
    });

    it( 'Method compareIsBetweenTwoDates SHOULD return true WHEN targetDate is same as fromDate and toDate', () => {
        // given
        const targetDate = '2023-04-05';
        const fromDate = '2023-04-05';
        const toDate = '2023-04-05';
        
        // Mock getMomentDate to return  moment objects with comparison methods
        const mockMoment = jasmine.createSpyObj('moment', ['isSameOrAfter', 'isSameOrBefore']);
        mockMoment.isSameOrAfter.and.returnValue(true);
        mockMoment.isSameOrBefore.and.returnValue(true);
        spyOn( underTest, 'getMomentDate' ).and.returnValue( mockMoment );

        // when
        const actual = underTest.compareIsBetweenTwoDates(targetDate, fromDate, toDate);

        // then
        expect(actual).toBeTruthy();
    });
});

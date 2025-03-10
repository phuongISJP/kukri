import {
    YearMonthPeriodPipe
} from './../../../../app/shared/pipes/common/year-month-period.pipe';
import { DatePeriod } from './../../../../app/shared/models/payments/date-period.model';

describe( 'YearMonthPeriodPipe', () => {

    const underTest: YearMonthPeriodPipe = new YearMonthPeriodPipe();
    const format: string = 'MMM YYYY';

    it( 'Method transform SHOULD return undefined WHEN given date is undefined', () => {
        // given 
        const yearMonthPeriod: DatePeriod = undefined;
        const expected = undefined;

        // when
        const actual = underTest.transform( yearMonthPeriod, format );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct formatted from and to date WHEN given date is not undefined', () => {
        // given 
        const yearMonthPeriod = new DatePeriod( '2021-09', '2021-11' );
        
        const expected = 'Sep 2021 - Nov 2021';

        // when
        const actual = underTest.transform( yearMonthPeriod, format );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct formatted to date WHEN given date is not undefined', () => {
        // given 
        const yearMonthPeriod = new DatePeriod('2021-11', '2021-11' );
        
        const expected = 'Nov 2021';

        // when
        const actual = underTest.transform( yearMonthPeriod, format );

        // then
        expect( actual ).toEqual( expected );
    } );
} );

import { CustomDatePipe } from '../../../../app/shared/pipes/common/custom-date.pipe';

describe( 'CustomDatePipe', () => {

    const underTest: CustomDatePipe = new CustomDatePipe();
    const format: string = 'MMM DD, YYYY';

    it( 'Method transform SHOULD return undefined WHEN given date is undefined', () => {
        // given 
        const date: Date = undefined;
        const expected = undefined;

        // when
        const actual = underTest.transform( date, format );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return formatted date WHEN given date is not undefined', () => {
        // given 
        const date: Date = new Date( '2021-09-20T00:00:00' );
        const expected = 'Sep 20, 2021';

        // when
        const actual = underTest.transform( date, format );

        // then
        expect( actual ).toEqual( expected );
    } );
} );
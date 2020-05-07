import { UnescapePipe } from './../../../app/shared/pipes'

describe( 'UnescapePipe', () => {
    const underTest: UnescapePipe = new UnescapePipe();
    it( 'Method transform SHOULD set return correct data WHEN called', () => {
        // given
        const value = "GNC Men'S Mega Men Timed Release (90s)";
        const expected = "GNC Men'S Mega Men Timed Release (90s)";

        // when
        const actual = underTest.transform(value)

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD set return unescape string WHEN called with escape string', () => {
        // given
        const value = 'GNC Men&#039;S Mega Men Timed Release (90s)';
        const expected = "GNC Men'S Mega Men Timed Release (90s)";

        // when
        const actual = underTest.transform(value)

        // then
        expect( actual ).toEqual( expected );
    });
});

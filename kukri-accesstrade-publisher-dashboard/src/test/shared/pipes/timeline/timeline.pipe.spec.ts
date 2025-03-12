import { TimelineTransformPipe } from "../../../../app";

describe( 'TimelineTransformPipe Test', () => {
    const underTest: TimelineTransformPipe = new TimelineTransformPipe();

    it( 'Method transform SHOULD transform date to "minutes ago"', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (10 * 60 * 1000) );

        // when
        const actual = underTest.transform(eventDate);

        // then
        expect( actual ).toEqual( '10 minutes ago' );
    } );

    it( 'Method transform SHOULD transform date to "hours ago"', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (5 * 60 * 60 * 1000) );

        // when
        const actual = underTest.transform(eventDate);

        // then
        expect( actual ).toEqual( '5 hours ago' );
    } );

    it( 'Method transform SHOULD transform date to "yesterday"', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (24 * 60 * 60 * 1000) );

        // when
        const actual = underTest.transform( eventDate );

        // then
        expect( actual ).toEqual( 'yesterday' );
    } );

    it( 'Method transform SHOULD transform date to "days ago"', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (3 * 24 * 60 * 60 * 1000) );

        // when
        const actual = underTest.transform( eventDate );

        // then
        expect( actual ).toEqual( '3 days ago' );
    } );

    it( 'Method transform SHOULD transform date to "weeks ago"', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (8 * 24 * 60 * 60 * 1000) );

        // when
        const actual = underTest.transform( eventDate.toString() );

        // then
        expect( actual ).toEqual( '1 week ago' );
    } );

    it( 'Method transform SHOULD transform date to specified format if date is older than 2 weeks', () => {
        // given
        const now = new Date();
        const eventDate = new Date( now.getTime() - (20 * 24 * 60 * 60 * 1000) );
        const expectedFormat = eventDate.toLocaleDateString( 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        } );

        // when
        const actual = underTest.transform( eventDate );

        // then
        expect( actual ).toEqual( expectedFormat );
    } );
} );

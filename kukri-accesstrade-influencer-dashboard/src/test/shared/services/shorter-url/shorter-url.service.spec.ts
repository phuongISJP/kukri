import { inject, TestBed } from '@angular/core/testing';
import { ApiService, ShorterUrlService } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getPlainText( originalUrl: string ): Observable<string> {
        return null;
    }
}

describe( 'ShorterUrlService Test', () => {
    let underTest: ShorterUrlService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ShorterUrlService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [ShorterUrlService], ( shorterUrlService: ShorterUrlService ) => {
        underTest = shorterUrlService;
    }) );

    it( 'Method findShorterUrl SHOULD return correct data WHEN called', () => {
        // given
        const originalUrl = 'originalUrl';
        const expected = 'shorterUrl';
        const campaignId = 1;
        spyOn( mockApiService, 'getPlainText' ).and.returnValue( Observable.of(expected) );
        spyOn( underTest, 'encodeURIComponent' ).and.returnValue( expected );

        // when
        const actual = underTest.findShorterUrl(originalUrl, campaignId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
        expect( underTest.encodeURIComponent ).toHaveBeenCalledWith( originalUrl );
    });

    it( 'Method encodeURIComponent SHOULD return correct data WHEN called', () => {
        // given
        const originalUrl = 'https://test-abc.123.net';
        const expected = 'https%3A%2F%2Ftest%2dabc%2e123%2enet';

        // when
        const actual = underTest.encodeURIComponent(originalUrl);

        // then
        expect(actual).toEqual(expected);
    });
});

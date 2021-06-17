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

        // when
        const actual = underTest.findShorterUrl(originalUrl, campaignId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });
});

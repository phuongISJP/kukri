import { inject, TestBed } from '@angular/core/testing';
import { CreativeService, ApiService } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'CreativeService Test', () => {
    let underTest: CreativeService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [CreativeService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [CreativeService], ( creativeService: CreativeService ) => {
        underTest = creativeService;
    }) );

    it( 'Method findCreatives SHOULD call correct API path WHEN called', () => {
        // given
        const expected = '/v1/publishers/creatives/availableForInfluencers?siteId=5&size=10&campaignCategoryType=OTHERS&keyword=keyword&brand=brand&sortBy=PRICE&sortType=DESC';

        // when
        const actual = underTest.findCreatives('5', 'keyword', 'brand', 'OTHERS', 'PRICE', 'DESC');

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });
});

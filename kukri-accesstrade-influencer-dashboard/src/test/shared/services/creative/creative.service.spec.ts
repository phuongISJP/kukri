import { inject, TestBed } from '@angular/core/testing';
import { CreativeService, ApiService } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getData(path: string): Observable<any> {
        return of(path);
    }
}

describe('CreativeService Test', () => {
    let underTest: CreativeService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CreativeService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach(inject([CreativeService], (creativeService: CreativeService) => {
        underTest = creativeService;
    }));

    it('Method getCreativesAvailableForInfluencers SHOULD return correct data WHEN called', () => {
        // given
        const brand = 'NaiinBooks';
        const expected = '/v1/creatives/availableForInfluencers?brand=NaiinBooks';

        // when
        const actual = underTest.getCreativesAvailableForInfluencers(brand);

        // then
        actual.subscribe(value => {
            expect(value.toString()).toBe(expected);
        });
    });
});

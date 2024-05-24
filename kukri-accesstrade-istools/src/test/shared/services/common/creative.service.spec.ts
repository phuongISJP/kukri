import { inject, TestBed } from '@angular/core/testing';

import { Observable, of } from 'rxjs';

import { ApiService, CreativeService, ProductFeed, status } from '../../../../app';

export class MockApiService {
    postDataAndExtractResult(path: string, data: any): Observable<void> {
        return undefined;
    }
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('CreativeService Test', () => {
    let underTest: CreativeService;
    const mockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CreativeService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach(inject([CreativeService], (
        creativeService: CreativeService) => {
        underTest = creativeService;
    }));

    it('Method insertProductFeed SHOULD send correct data WHEN called', () => {
        // given
        const campaignId = 1;
        const name = 'name';
        const description = 'description';
        const fileName = 'fileName';
        const url = '/v1/staff/creative/product-feed';
        const request = { campaignId, name, description, fileName };
        const expected = undefined;
        spyOn(mockApiService, 'postDataAndExtractResult').and.returnValue(of(expected));

        // when
        const actual = underTest.insertProductFeed(campaignId, name, description, fileName);

        // then
        expect(mockApiService.postDataAndExtractResult).toHaveBeenCalledWith(url, request);
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

	    it('Method getProductFeeds SHOULD return correct data WHEN called', () => {
        // given
        const campaignId = 1;
        const expected = getProductFeeds();
        spyOn( mockApiService, 'getData' ).and.returnValue(of(expected));

        // when
        const actual = underTest.getProductFeeds(campaignId);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expected);
        });
    });

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed('fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed('Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed('Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }

});

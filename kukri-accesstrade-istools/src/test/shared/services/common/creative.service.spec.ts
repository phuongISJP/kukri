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

    putDataAndGetResponseStatus( path: string, data: any ): Observable<any> {
        return null;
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

    it('Method updateProductFeed SHOULD update successfully WHEN called', () => {
        // given
        const productFeed = new ProductFeed(1, 'fashion', 'Nulla vitae dolor neque.', 'filename01update.csv', status.activate);
        const campaignId = 12;
        spyOn( mockApiService, 'putDataAndGetResponseStatus' ).and.returnValue(of( true ));

        // when
        underTest.updateProductFeed(productFeed, campaignId);

        // then
        expect( mockApiService.putDataAndGetResponseStatus ).toHaveBeenCalledWith( '/v1/staff/creative/product-feed', {creativeId: 1, name: 'fashion', fileName: 'filename01update.csv', description : 'Nulla vitae dolor neque.', campaignId : 12, creativeStatus: 'ACTIVATED' } );
    });

    it('Method getProductFeedFileNames SHOULD return product feed file names successfully WHEN called', () => {
        // given
        const campaignId = 1;
        const fileNames = ['file1.csv', 'file2.csv'];
        spyOn( mockApiService, 'getData' ).and.returnValue(of( fileNames ));

        // when
        underTest.getProductFeedFileNames(campaignId);

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/creative/product-feed/files-name/1');
    });

    it('Method updateCreativeStatus SHOULD update successfully WHEN called', () => {
        // given
        const creativeIds = [12];
        const campaignId = 1;
        const creativeStatus = 'ACTIVATED';
        spyOn( mockApiService, 'putDataAndGetResponseStatus' ).and.returnValue(of( true ));

        // when
        underTest.updateCreativeStatus(creativeIds, campaignId, creativeStatus);

        // then
        expect( mockApiService.putDataAndGetResponseStatus ).toHaveBeenCalledWith( '/v1/staff/creative/update-status',
            {creativeIds, campaignId, creativeStatus});
    });

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed(1, 'fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed(2, 'Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed(3, 'Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }

});

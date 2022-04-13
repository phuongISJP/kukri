import { TestBed, inject } from '@angular/core/testing';
import { ProductFeedSynchronizationService, ProductFeedSynchronizationRequest } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { Observable } from 'rxjs';
import { Assert } from "../../../assert";

export class MockApiService {
    postDataAndExtractResult( path: string, data: any ): Observable<Number> {
        return null;
    }
}

describe('ProductFeedSynchronizationService Test', () => {
  let underTest: ProductFeedSynchronizationService;
  const mockApiService: MockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [ProductFeedSynchronizationService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([ ProductFeedSynchronizationService ], (
          productFeedSynchronizationService: ProductFeedSynchronizationService) => {
      underTest = productFeedSynchronizationService;
  }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method synchronizeProductFeed SHOULD return correct data WHEN called', () => {
      // given
      const expected = 200;
      const campaignId = 10;
      const api = '/v1/staff/product-feed-synchronization';
      spyOn( mockApiService, 'postDataAndExtractResult' ).and.returnValue( expected );
      const productFeedSynchronizationRequest: ProductFeedSynchronizationRequest = new ProductFeedSynchronizationRequest( campaignId );

      // when
      let actual = underTest.synchronizeProductFeed(campaignId);

      // then
      expect( mockApiService.postDataAndExtractResult ).toHaveBeenCalledWith( api, productFeedSynchronizationRequest );
      Assert.assertSame( expected, actual );
  });
});


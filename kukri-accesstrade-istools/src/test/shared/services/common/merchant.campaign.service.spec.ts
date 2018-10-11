import { TestBed, inject } from '@angular/core/testing';
import { MerchantCampaignService, ApiService } from '../../../../app';
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('MerchantCampaignService Test', () => {
  let underTest: MerchantCampaignService;
  let mockApiService = new MockApiService();
  
  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [MerchantCampaignService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([MerchantCampaignService], (
          merchantCampaignService: MerchantCampaignService) => {
      underTest = merchantCampaignService;
  }));

  it('Method getMerchantCampaigns SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getMerchantCampaigns(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

import { TestBed, inject } from '@angular/core/testing';
import { CampaignService, ApiService } from '../../../../app';
import { Observable } from 'rxjs/Observable';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('CampaignService Test', () => {
  let underTest: CampaignService;
  let mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [CampaignService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([CampaignService], (
          campaignService: CampaignService) => {
      underTest = campaignService;
  }));

  it('Method getCampaigns SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/campaigns/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getCampaigns(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });

  it('Method getCampaignTypes SHOULD return correct data WHEN called', () => {
      // given
      let expected = '/v1/campaigns/types';

      // when
      let actual = underTest.getCampaignTypes();

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });

  it('Method getCampaignStatuses SHOULD return correct data WHEN called', () => {
      // given
      let expected = '/v1/campaigns/statuses';

      // when
      let actual = underTest.getCampaignStatuses();

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

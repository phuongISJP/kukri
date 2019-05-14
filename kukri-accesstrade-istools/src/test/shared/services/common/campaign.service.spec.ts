import { TestBed, inject } from '@angular/core/testing';
import { CampaignService, ApiService } from '../../../../app';
import { Observable } from 'rxjs/Observable';
import { Response, ResponseOptions } from "@angular/http";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }

    getPlainText(): Observable<any> {
        return Observable.of( null );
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

    it('Method getCampaignName SHOULD return correct data WHEN given campaign Id is a number', () => {
        // given
        let campaignId = 123;
        let expectedCampaignName = "campaignName";
        spyOn(mockApiService, 'getPlainText').and.returnValue(Observable.of(expectedCampaignName));

        // when
        let actual = underTest.getCampaignName(campaignId);

        // then
        actual.subscribe(value => {
            expect(value).toBe(expectedCampaignName);
        });
    });

    it( 'Method getCampaignName SHOULD set correct error message WHEN given campaign Id is not a number', () => {
        // given
        let campaignId = null;
        let responseOptions: ResponseOptions = new ResponseOptions();
        let errorMessage: string = "Campaign Id is not a number!";
        responseOptions.body = `{"errorMessage": "${errorMessage}"}`;
        let expected = new Response( responseOptions );
        spyOn( mockApiService, 'getPlainText' ).and.stub();

        // when
        let actual = underTest.getCampaignName( campaignId );

        // then
        actual.subscribe( value => {
            },
            error => {
                expect( error.json().errorMessage ).toBe( expected.json().errorMessage );
                expect( mockApiService.getPlainText ).not.toHaveBeenCalled();
            } );
    } );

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

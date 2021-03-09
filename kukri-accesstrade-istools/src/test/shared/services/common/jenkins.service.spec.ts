import { TestBed, inject } from '@angular/core/testing';
import { JenkinsService, JenkinsJobRequest } from '../../../../app';
import { ApiService } from "../../../../app/shared/services/common/api.service";
import { Observable, of } from 'rxjs';
import { Assert } from "../../../assert";

export class MockApiService {
    postDataAndExtractResult( path: string, data: any ): Observable<Number> {
        return null;
    }
}

describe('JenkinsService Test', () => {
  let underTest: JenkinsService;
  const mockApiService: MockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [JenkinsService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([ JenkinsService ], (
          jenkinsService: JenkinsService) => {
      underTest = jenkinsService;
  }));

  it('Method buildJenkinsJob SHOULD return correct data WHEN called', () => {
      // given
      const expected = 200;
      const campaignId = 10;
      const api = '/v1/staff/jenkins/build';
      spyOn( mockApiService, 'postDataAndExtractResult' ).and.returnValue( expected );
      const jenkinsJobRequest : JenkinsJobRequest = new JenkinsJobRequest('Product Feed Elasticsearch Sync Scheduler','TARGET_CAMPAIGN_IDS=10');

      // when
      let actual = underTest.buildJenkinsJob(campaignId)

      // then
      expect( mockApiService.postDataAndExtractResult ).toHaveBeenCalledWith( api, jenkinsJobRequest );
      Assert.assertSame( expected, actual );
  });
});


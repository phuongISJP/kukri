import { TestBed, inject } from '@angular/core/testing';
import { PublisherSiteService, ApiService } from '../../../../app';
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('PublisherSiteService Test', () => {
  let underTest: PublisherSiteService;
  let mockApiService = new MockApiService();
  
  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [PublisherSiteService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([PublisherSiteService], (
          publisherSiteService: PublisherSiteService) => {
      underTest = publisherSiteService;
  }));

  it('Method getPublisherSites SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/sites/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getPublisherSites(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

import { TestBed, inject } from '@angular/core/testing';
import { ApiService, PublisherAgencyService } from '../../../../app';
import { Observable } from 'rxjs/Observable';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('PublisherAgencyService Test', () => {
  let underTest: PublisherAgencyService;
  let mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [PublisherAgencyService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([PublisherAgencyService], (
          publisherAgencyService: PublisherAgencyService) => {
      underTest = publisherAgencyService;
  }));

  it('Method getPublisherAgencies SHOULD return correct data WHEN called', () => {
      // given
      let expected = '/v1/staff/publisher-agencies';

      // when
      let actual = underTest.getPublisherAgencies();

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

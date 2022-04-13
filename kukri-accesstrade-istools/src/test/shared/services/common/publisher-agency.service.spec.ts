import { TestBed, inject } from '@angular/core/testing';
import { ApiService, PublisherAgencyService } from '../../../../app';
import { Observable, of } from 'rxjs';

class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('PublisherAgencyService Test', () => {
  let underTest: PublisherAgencyService;
  const mockApiService = new MockApiService();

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

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method getPublisherAgencies SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/staff/publisher-agencies';

      // when
      const actual = underTest.getPublisherAgencies();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });
});

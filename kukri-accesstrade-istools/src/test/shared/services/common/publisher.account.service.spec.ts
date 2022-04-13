import { TestBed, inject } from '@angular/core/testing';
import { PublisherAccountService, ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('PublisherAccountService Test', () => {
  let underTest: PublisherAccountService;
  const mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [PublisherAccountService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([PublisherAccountService], (
          publisherAccountService: PublisherAccountService) => {
      underTest = publisherAccountService;
  }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method getPublisherAccounts SHOULD return correct data WHEN called', () => {
      // given
      const keyword = 'accesstrade';
      const expected = '/v1/staff/publishers/names-ids?searchKeyword=accesstrade';

      // when
      const actual = underTest.getPublisherAccounts(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

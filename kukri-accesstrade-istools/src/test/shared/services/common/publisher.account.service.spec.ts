import { TestBed, inject } from '@angular/core/testing';
import { PublisherAccountService, ApiService } from '../../../../app';
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('PublisherAccountService Test', () => {
  let underTest: PublisherAccountService;
  let mockApiService = new MockApiService();
  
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

  it('Method getPublisherAccounts SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/publishers/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getPublisherAccounts(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

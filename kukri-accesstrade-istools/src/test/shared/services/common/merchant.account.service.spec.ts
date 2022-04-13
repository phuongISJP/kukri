import { TestBed, inject } from '@angular/core/testing';
import { MerchantAccountService, ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('MerchantAccountService Test', () => {
  let underTest: MerchantAccountService;
  const mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [MerchantAccountService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([MerchantAccountService], (
          merchantAccountService: MerchantAccountService) => {
      underTest = merchantAccountService;
  }));

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method getMerchantAccounts SHOULD return correct data WHEN called', () => {
      // given
      const keyword = 'accesstrade';
      const expected = '/v1/staff/merchants/names-ids?searchKeyword=accesstrade';

      // when
      const actual = underTest.getMerchantAccounts(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

import { TestBed, inject } from '@angular/core/testing';
import { MerchantAccountService, ApiService } from '../../../../app';
import { Observable } from "rxjs/Observable";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('MerchantAccountService Test', () => {
  let underTest: MerchantAccountService;
  let mockApiService = new MockApiService();
  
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

  it('Method getMerchantAccounts SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/merchants/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getMerchantAccounts(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});

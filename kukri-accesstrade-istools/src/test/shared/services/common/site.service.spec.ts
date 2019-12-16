import { TestBed, inject } from '@angular/core/testing';
import { SiteService, ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('SiteService Test', () => {
  let underTest: SiteService;
  let mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule({
          providers: [SiteService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach(inject([SiteService], (
          siteService: SiteService) => {
      underTest = siteService;
  }));

  it('Method getSites SHOULD return correct data WHEN called', () => {
      // given
      let keyword = 'accesstrade';
      let expected = '/v1/staff/sites/names-ids?searchKeyword=accesstrade';

      // when
      let actual = underTest.getSites(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });

  it('Method getSiteTypes SHOULD return correct data WHEN called', () => {
      // given
      let expected = '/v1/sites/types';

      // when
      let actual = underTest.getSiteTypes();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });

  it('Method getNonEmptySiteTypes SHOULD return correct data WHEN called', () => {
      // given
      let expected = '/v1/sites/types/non-empty';

      // when
      let actual = underTest.getNonEmptySiteTypes();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });
});

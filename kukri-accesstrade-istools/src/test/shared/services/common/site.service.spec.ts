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
  const mockApiService = new MockApiService();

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

    afterEach(() => {
        TestBed.resetTestingModule();
    });

  it('Method getSites SHOULD return correct data WHEN called', () => {
      // given
      const keyword = 'accesstrade';
      const expected = '/v1/staff/sites/names-ids?searchKeyword=accesstrade';

      // when
      const actual = underTest.getSites(keyword);

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });

  it('Method getSiteTypes SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/sites/types';

      // when
      const actual = underTest.getSiteTypes();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });

  it('Method getNonEmptySiteTypes SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/sites/types/non-empty';

      // when
      const actual = underTest.getNonEmptySiteTypes();

      // then
      actual.subscribe(value => {
          expect(value.toString()).toBe(expected);
      });
  });
});

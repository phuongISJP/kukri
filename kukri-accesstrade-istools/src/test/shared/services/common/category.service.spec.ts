import { TestBed, inject } from '@angular/core/testing';
import { CategoryService, ApiService } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('CategoryService Test', () => {
  let underTest: CategoryService;
  const mockApiService = new MockApiService();

  beforeEach(() => {
      TestBed.configureTestingModule( {
          providers: [CategoryService,
              { provide: ApiService, useValue: mockApiService }]
      });
  });

  beforeEach( inject( [CategoryService], (
      siteService: CategoryService ) => {
      underTest = siteService;
  }) );

  it('Method getCategories SHOULD return correct data WHEN called', () => {
      // given
      const expected = '/v1/categories';

      // when
      const actual = underTest.getCategories();

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});
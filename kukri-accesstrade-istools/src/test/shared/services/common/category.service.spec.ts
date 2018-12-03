import { TestBed, inject } from '@angular/core/testing';
import { CategoryService, ApiService } from '../../../../app';
import { Observable } from 'rxjs/Observable';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return Observable.of(path);
    }
}

describe('CategoryService Test', () => {
  let underTest: CategoryService;
  let mockApiService = new MockApiService();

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
      let expected = '/v1/categories';

      // when
      let actual = underTest.getCategories();

      // then
      actual.subscribe(value => {
          expect(value).toBe(expected);
      });
  });
});
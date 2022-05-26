import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs-compat/Observable';
import { of } from 'rxjs/internal/observable/of';
import { ApiService, CategoryService } from "../../../../app/shared/services/common";

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of(path);
    }
}

describe('CategoryService Test', () => {
    let underTest: CategoryService;
    const mockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CategoryService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach(inject([CategoryService], (categoryService: CategoryService) => {
        underTest = categoryService;
    }));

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
});

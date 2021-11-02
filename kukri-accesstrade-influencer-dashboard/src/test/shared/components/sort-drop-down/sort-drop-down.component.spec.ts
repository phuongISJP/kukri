import { DOCUMENT } from '@angular/common';
import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { SortDropDownComponent, } from '../../../../app';
import {ActivatedRoute, Router, Params } from '@angular/router';
import { LocalStorageService } from '../../../../app/shared/services';
import { localStorageName, sortBys, sortTypes } from '../../../../app/shared/constants';
import { ProductSort } from '../../../../app/shared/models'
import { TranslateService } from '@ngx-translate/core';

class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

class MockRouter {
    navigate(): void { }
};

class MockLocalStorageService {
    getStringItem(): string { return null; };
    setItem(): void { };
};

class MockTranslateService {
    get(key: string | Array<string>, interpolateParams?: Object): Observable<string | any> {
        return of(key);
    }
};

describe( 'SortDropDownComponent', () => {
    let underTest: SortDropDownComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    let mockRouter = new MockRouter();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();
    const keywordParam = 'nike';
    const brandParam = 'lazada';
    const campaignCategoryTypeParam = 'E-commerce';
    const sortByParam = 'REWARD';
    const sortTypeParam = 'DESC';
    const productSort: ProductSort = new ProductSort(keywordParam, brandParam, campaignCategoryTypeParam, sortByParam, sortTypeParam);

    beforeEach(() => {
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'keyword': keywordParam, 'brand': brandParam, 'campaignCategoryType': campaignCategoryTypeParam, 'sortBy': sortByParam, 'sortType': sortTypeParam }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: Router, useValue: mockRouter },
                { provide: TranslateService, useValue: mockTranslateService },
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Router, LocalStorageService, TranslateService],
        (route: ActivatedRoute, router: Router, localStorageService: LocalStorageService, translate: TranslateService ) => {
            underTest = new SortDropDownComponent( route, router, localStorageService, translate );
        }) );

    it( 'Method initSortElementFromLocalStorage SHOULD work correctly WHEN called', () => {
        // given
        const sortName = 'Recommend';
        const sortByStorage = 'PRICE';
        const sortTypeStorage = 'DESC';
        const sortBy = {};
        const sortType = {};
        const localStorageServiceSpyOn = spyOn( mockLocalStorageService, 'getStringItem' );
        localStorageServiceSpyOn.withArgs(localStorageName.sortBy).and.returnValue( sortByStorage );
        localStorageServiceSpyOn.withArgs(localStorageName.sortType).and.returnValue( sortTypeStorage );
        spyOn( underTest, 'getSortBy' ).withArgs(sortByStorage).and.returnValue( sortBy );
        spyOn( underTest, 'getSortType' ).withArgs(sortTypeStorage).and.returnValue( sortType );
        spyOn( underTest, 'initSortUrlParameter').withArgs(sortBy, sortType).and.stub();

        // when
        underTest.initSortElementFromLocalStorage();

        // then
        expect( underTest.initSortUrlParameter ).toHaveBeenCalled();
    });

    it( 'Method sortProductCreative SHOULD work sort by default WHEN given sortBy is default', () => {
        // given
        underTest.productSort = productSort;
        const sortBy = sortBys.DEFAULT;
        const sortType = sortTypes.DESC;
        spyOn( mockLocalStorageService, 'setItem' ).withArgs(localStorageName.sortBy, sortBy.name);

        // when
        underTest.sortProductCreative(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortBy.value);
    });

    it( 'Method sortProductCreative SHOULD work sort by correctly WHEN given sortBy is not default', () => {
        // given
        underTest.productSort = productSort;
        const sortBy = sortBys.PRICE;
        const sortType = sortTypes.DESC;
        const sortName = 'Price - highest first';
        const localStorageServiceSpyOn = spyOn( mockLocalStorageService, 'setItem' );
        localStorageServiceSpyOn.withArgs(localStorageName.sortBy, sortBy.name);
        localStorageServiceSpyOn.withArgs(localStorageName.sortType, sortType.name);

        // when
        underTest.sortProductCreative(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortName);
    });

    it( 'Method getSortBy SHOULD return default data WHEN the input name is not valid', () => {
        // given
        const sortByName = 'ABC';

        // when
        const actual = underTest.getSortBy(sortByName);

        // then
        expect(sortBys.DEFAULT ).toEqual( actual );
    });

    it( 'Method getSortBy SHOULD return correct sortBy data WHEN the input name is valid', () => {
        // given
        const sortByName = 'PRICE';

        // when
        const actual = underTest.getSortBy(sortByName);

        // then
        expect(sortBys.PRICE ).toEqual( actual );
    });

    it( 'Method getSortType SHOULD return default data WHEN the input name is not valid', () => {
        // given
        const sortByName = 'XYZ';

        // when
        const actual = underTest.getSortType(sortByName);

        // then
        expect(sortTypes.DESC ).toEqual( actual );
    });

    it( 'Method getSortType SHOULD return correct sortBy data WHEN the input name is valid', () => {
        // given
        const sortByName = 'ASC';

        // when
        const actual = underTest.getSortType(sortByName);

        // then
        expect(sortTypes.ASC ).toEqual( actual );
    });

    it( 'Method initSortUrlParameter SHOULD set sort by correctly WHEN given sortBy is default', () => {
        // given
        const sortBy = sortBys.DEFAULT;
        const sortType = sortTypes.DESC;

        // when
        underTest.initSortUrlParameter(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortBy.value);
    });

    it( 'Method initSortUrlParameter SHOULD set sort by correctly WHEN given sortBy is not default', () => {
        // given
        const sortBy = sortBys.PRICE;
        const sortType = sortTypes.DESC;
        const sortName = 'Price - highest first';

        // when
        underTest.initSortUrlParameter(sortBy, sortType);

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
        expect( underTest.sortName ).toEqual(sortName);
    });
});

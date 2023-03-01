import {fakeAsync, inject, TestBed, tick} from '@angular/core/testing';
import {Params, Router} from '@angular/router';
import {Observable, of} from 'rxjs';
import {CacheService, CreativeSearchCacheData, CreativeSummary, ScrollCacheData} from 'src/app';
import {
    CreativeSingleItemComponent
} from 'src/app/dashboard/creative/creative-search/creative-single-item/creative-single-item.component';

class MockRouter {
    navigateByUrl(...params): Promise<boolean> {
        return Promise.resolve(true);
    }
}

class MockCacheService {
    set(key: string, value: any): void {
    };

    pop(key: string): any {
        return null
    };

    has(key: string): boolean {
        return false
    };
}

describe('CreativeSingleItemComponent Test', () => {
    let underTest: CreativeSingleItemComponent;
    let mockRouter = new MockRouter();
    let mockCacheService = new MockCacheService();

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: Router, useValue: mockRouter},
                {provide: CacheService, useValue: mockCacheService}
            ]
        });
    });

    beforeEach(inject([Router, CacheService],
        (router: Router, mockCacheService: CacheService) => {
            underTest = new CreativeSingleItemComponent(router, mockCacheService);
        }));

    it('Method redirectBrand SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'setScrollCacheData').and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectBrand('nike');

        // then
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard/others/brand-details?brand=nike');
    });

    it('Method redirectCreative SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn(mockRouter, 'navigateByUrl').and.stub();
        spyOn(underTest, 'setScrollCacheData').and.stub();
        underTest.selectedCampaignCategoryType = "Others";

        // when
        underTest.redirectCreative("c_123");

        // then
        expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard/details/c_123');
    });

    it('Method setScrollCacheData SHOULD set correct data WHEN called', () => {
        // given
        const brands = new Map();
        const creativeSummaries = [new CreativeSummary()];
        underTest.brands = brands;
        underTest.creativeSummaries = creativeSummaries;
        const scrollY = 150;
        spyOn(underTest, 'getScrollY').and.returnValue(scrollY);
        spyOn(mockCacheService, 'set').and.stub();
        const creativeSearchCacheData: CreativeSearchCacheData = new CreativeSearchCacheData(creativeSummaries, brands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(creativeSearchCacheData, scrollY);

        // when
        underTest.setScrollCacheData();

        // then
        expect(mockCacheService.set).toHaveBeenCalledWith('creativeSearch', scrollCacheData);
    });
});

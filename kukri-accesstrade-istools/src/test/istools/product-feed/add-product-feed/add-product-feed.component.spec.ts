import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Observable, from, of } from 'rxjs';

import { CreativeService, ItemGroup, ProductFeed, status } from 'src/app';
import { AddProductFeedComponent } from 'src/app/istools/product-feed/add-product-feed/add-product-feed.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCreativeService {
    insertProductFeed(campaignId: number, name: string, description: string, fileName: string): Observable<void> {
        return of(undefined);
    }
}

describe('AddProductFeedComponent Test', () => {
    let underTest: AddProductFeedComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCreativeService = new MockCreativeService();

    beforeEach(() => {
        mockActivatedRoute = {
            params: from([{ campaignId: '1' }])
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CreativeService, useValue: mockCreativeService },
            ]
        });
    });

    beforeEach(
        inject([ ActivatedRoute, CreativeService ],
            (
                activatedRoute: ActivatedRoute,
                creativeService: CreativeService,
            ) => {
                underTest = new AddProductFeedComponent(activatedRoute, creativeService);
            })
    );

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn(underTest, 'loadProductFeedList').and.stub();
        spyOn(underTest, 'initFileNames').and.stub();
        spyOn(mockActivatedRoute, 'params').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.loadProductFeedList).toHaveBeenCalled();
        expect(underTest.initFileNames).toHaveBeenCalled();
    });


    it('Method onFileNameChanged SHOULD set correct values WHEN called', () => {
        // given
        const selectedFileName = new ItemGroup('filenameB.csv');
        const productFeed = new ProductFeed('product', '', 'filenameA.csv', status.deactivate);

        // when
        underTest.onFileNameChanged(selectedFileName, productFeed);

        // then
        expect(underTest.selectedFileName).toBe(selectedFileName);
        expect(productFeed.fileName).toBe('filenameB.csv');
    });

    it('Method saveProductFeedDetails SHOULD set correct values WHEN called', () => {
        // given
        const productFeed = new ProductFeed('product', '', 'filenameA.csv', status.deactivate);
        underTest.productFeedList = getProductFeeds();

        // when
        underTest.saveProductFeedDetails(productFeed);

        // then
        expect(underTest.productFeedList[5]).toBe(productFeed);
    });

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed('fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed('Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed(
                'Gadget',
                'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac',
                'filename03.csv',
                status.activate,
            ),
            new ProductFeed(
                'Beauty & Health',
                'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed',
                'filename04.csv',
                status.activate,
            ),
            new ProductFeed('Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate),
        ];
    }
});

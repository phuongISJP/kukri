import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from "@angular/router";
import { Observable, from } from 'rxjs'
import { ItemGroup, ProductFeed, status } from 'src/app';
import { ProductFeedListComponent } from 'src/app/istools/product-feed/product-feed-list/product-feed-list.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

describe('ProductFeedListComponent Test', () => {
    let underTest: ProductFeedListComponent;
    let mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': from([{ 'campaignId': '1' }])
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });

    beforeEach(
        inject([ActivatedRoute],
            (
                activatedRoute: ActivatedRoute,
            ) => {
                underTest = new ProductFeedListComponent(activatedRoute);
            })
    );

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn(underTest, 'loadProductFeedList').and.stub();
        spyOn(underTest, 'initFileNames').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.loadProductFeedList).toHaveBeenCalled();
        expect(underTest.initFileNames).toHaveBeenCalled();
    });


    it("Method onFileNameChanged SHOULD set correct values WHEN called", () => {
        // given
        const selectedFileName = new ItemGroup('filenameB.csv');
        const productFeed = new ProductFeed('product', '', 'filenameA.csv', status.deactivate);

        // when
        underTest.onFileNameChanged(selectedFileName, productFeed);

        // then
        expect(underTest.selectedFileName).toBe(selectedFileName);
        expect(productFeed.fileName).toBe('filenameB.csv');
    });

    it("Method saveProductFeedDetails SHOULD set correct values WHEN called", () => {
        // given
        const selectedFileName = 'fileNameABC.csv';
        underTest.selectedFileName = new ItemGroup(selectedFileName);
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest, 'removeHiddenClass').and.stub();

        // when
        underTest.saveProductFeedDetails(2);

        // then
        expect(underTest.productFeedList[2].fileName).toBe(selectedFileName);
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.removeHiddenClass).toHaveBeenCalled();
    });

    it("Method onChangeStatus SHOULD change status WHEN called", () => {
        // given
        const productFeed = new ProductFeed('abc', '', 'filename.csv', status.deactivate);

        // when
        underTest.onChangeStatus(productFeed);

        // then
        expect(productFeed.status).toBe(status.activate);
    });

    it("Method edit SHOULD update data correctly WHEN called", () => {
        // given
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest, 'removeHiddenClass').and.stub();

        // when
        underTest.edit(2);

        // then
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.removeHiddenClass).toHaveBeenCalled();
    });

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed('fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed('Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed('Gadget', 'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac', 'filename03.csv', status.activate),
            new ProductFeed('Beauty & Health', 'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed', 'filename04.csv', status.activate),
            new ProductFeed('Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }
});

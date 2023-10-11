import { TestBed, inject } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from "@angular/router";
import { Observable, from } from 'rxjs'
import { ItemGroup, ProductFeed, status } from 'src/app';
import { ProductFeedListComponent } from 'src/app/istools/product-feed/product-feed-list/product-feed-list.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockFormBuilder {
    group() { };
}

describe('ProductFeedListComponent Test', () => {
    let underTest: ProductFeedListComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    let mockFormBuilder = new MockFormBuilder();

    beforeEach(() => {
        mockActivatedRoute = {
            'params': from([{ 'campaignId': '1' }])
        };
        mockFormBuilder = {
            group: jasmine.createSpy('group')
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: FormBuilder, useValue: mockFormBuilder }
            ]
        });
    });

    beforeEach(
        inject([ActivatedRoute, FormBuilder],
            (
                activatedRoute: ActivatedRoute,
                formBuilder: FormBuilder,
            ) => {
                underTest = new ProductFeedListComponent(activatedRoute, formBuilder);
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

    it("Method undoProductFeed SHOULD undo data correctly WHEN called", () => {
        // given
        const initForm = new FormGroup({
            productFeedName: new FormControl('aaaaaa'),
            description: new FormControl('bbbb'),
            fileName: new FormControl('filename.csv')
        });
        underTest.editProductFeedForm = initForm;
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest, 'removeHiddenClass').and.stub();

        // when
        underTest.undoProductFeed(2);

        // then
        expect(underTest.productFeedList[2].name).toEqual('aaaaaa');
        expect(underTest.productFeedList[2].description).toEqual('bbbb');;
        expect(underTest.productFeedList[2].fileName).toEqual('filename.csv');;
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.removeHiddenClass).toHaveBeenCalled();
    });

    it("Method edit SHOULD call addHiddenClass WHEN called", () => {
        // given
        const initForm = new FormGroup({
            productFeedName: new FormControl(''),
            description: new FormControl(''),
            fileName: new FormControl('')
        });
        underTest.editProductFeedForm = initForm;
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest.editProductFeedForm.get('productFeedName'), 'setValue').and.returnValue(underTest.productFeedList[2].name);
        spyOn(underTest.editProductFeedForm.get('description'), 'setValue').and.returnValue(underTest.productFeedList[2].description);
        spyOn(underTest.editProductFeedForm.get('fileName'), 'setValue').and.returnValue(underTest.productFeedList[2].fileName);
        spyOn(underTest, 'addHiddenClass').and.stub();

        // when
        underTest.edit(2);

        // then
        expect(underTest.editProductFeedForm.get('productFeedName').setValue).toHaveBeenCalledWith(underTest.productFeedList[2].name);
        expect(underTest.editProductFeedForm.get('description').setValue).toHaveBeenCalledWith(underTest.productFeedList[2].description);
        expect(underTest.editProductFeedForm.get('fileName').setValue).toHaveBeenCalledWith(underTest.productFeedList[2].fileName);
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.addHiddenClass).toHaveBeenCalled();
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

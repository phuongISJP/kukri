import { inject, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { from, Observable, of } from 'rxjs';
import { AlertsService, CampaignService, CreativeService, ItemGroup, ProductFeed, status} from 'src/app';
import { ProductFeedListComponent } from 'src/app/istools/product-feed/product-feed-list/product-feed-list.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockFormBuilder {
    group() { }
}

class MockCreativeService {
    getProductFeeds(campaignId: number): Observable<ProductFeed[]> {
        return null;
    }

    updateProductFeed(productFeed: ProductFeed): Observable<any> {
        return null;
    }

    getProductFeedFileNames(campaignId: number): Observable<string[]> {
        return null;
    }

    updateCreativeStatus(creativeIds: number[], campaignId: number, creativeStatus: string): Observable<string[]> {
        return null;
    }
}

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }
}

class MockAlertService {
    showError() {
    }

    showSuccess() {

    }
}

describe('ProductFeedListComponent Test', () => {
    let underTest: ProductFeedListComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    let mockFormBuilder = new MockFormBuilder();
    const mockCreativeService = new MockCreativeService();
    const mockCampaignService = new MockCampaignService();
    const mockAlertService = new MockAlertService();

    beforeEach(() => {
        mockActivatedRoute = {
            params: from([{ campaignId: '1' }])
        };
        mockFormBuilder = {
            group: jasmine.createSpy('group')
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: FormBuilder, useValue: mockFormBuilder },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: AlertsService, useValue: mockAlertService }
            ]
        });
    });

    beforeEach(
        inject([ActivatedRoute, FormBuilder, CreativeService, CampaignService, AlertsService],
            (
                activatedRoute: ActivatedRoute,
                formBuilder: FormBuilder,
                creativeService: CreativeService,
                campaignService: CampaignService,
                alertsService: AlertsService
            ) => {
                underTest = new ProductFeedListComponent(activatedRoute, formBuilder, creativeService, campaignService, alertsService);
            })
    );

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        const campaignName = 'campaignName';
        spyOn(underTest, 'loadProductFeedList').and.stub();
        spyOn(underTest, 'loadCampaignName').and.stub();
        spyOn(underTest, 'initEditForm').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadProductFeedList ).toHaveBeenCalled();
        expect( underTest.loadCampaignName ).toHaveBeenCalled();
        expect( underTest.initEditForm ).toHaveBeenCalled();
    });


    it('Method onFileNameChanged SHOULD set correct values WHEN called', () => {
        // given
        const selectedFileName = new ItemGroup('filenameB.csv');
        const productFeed = new ProductFeed(12, 'product', '', 'filenameA.csv', status.deactivate);

        // when
        underTest.onFileNameChanged(selectedFileName, productFeed);

        // then
        expect(underTest.selectedFileName).toBe(selectedFileName);
        expect(productFeed.fileName).toBe('filenameB.csv');
    });

    it('Method saveProductFeedDetails SHOULD set correct values WHEN called', () => {
        // given
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest, 'removeHiddenClass').and.stub();
        spyOn(mockCreativeService, 'updateProductFeed').and.returnValue(of( true ) );
        spyOn(mockAlertService, 'showSuccess').and.stub();

        // when
        underTest.saveProductFeedDetails(2);

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.removeHiddenClass).toHaveBeenCalled();
        expect(mockCreativeService.updateProductFeed).toHaveBeenCalled();
        expect(mockAlertService.showSuccess).toHaveBeenCalled();
    });

    it('Method onChangeStatus SHOULD change status WHEN called', () => {
        // given
        const productFeed = new ProductFeed(12, 'abc', '', 'filename.csv', status.deactivate);
        spyOn(mockCreativeService, 'updateCreativeStatus').and.returnValue(of( true ) );

        // when
        underTest.onChangeStatus(productFeed);

        // then
        expect(productFeed.status).toBe(status.activate);
        expect(underTest.isLoading).toBeFalsy();
        expect(mockCreativeService.updateCreativeStatus).toHaveBeenCalled();
    });

    it('Method undoProductFeed SHOULD undo data correctly WHEN called', () => {
        // given
        underTest.editProductFeedForm = new FormGroup({
            productFeedName: new FormControl('aaaaaa'),
            description: new FormControl('bbbb'),
            fileName: new FormControl('filename.csv')
        });
        underTest.productFeedList = getProductFeeds();
        underTest.productFeedList[2].isEnableEdit = true;
        spyOn(underTest, 'removeHiddenClass').and.stub();

        // when
        underTest.undoProductFeed(2);

        // then
        expect(underTest.productFeedList[2].name).toEqual('aaaaaa');
        expect(underTest.productFeedList[2].description).toEqual('bbbb');
        expect(underTest.productFeedList[2].fileName).toEqual('filename.csv');
        expect(underTest.productFeedList[2].isEnableEdit).toBeFalsy();
        expect(underTest.removeHiddenClass).toHaveBeenCalled();
    });

    it('Method edit SHOULD call addHiddenClass WHEN called', () => {
        // given
        underTest.editProductFeedForm = new FormGroup({
            productFeedName: new FormControl(''),
            description: new FormControl(''),
            fileName: new FormControl('')
        });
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

    it('Method loadProductFeedList SHOULD set correct values WHEN the product feed is found', () => {
        // given
        const productFeeds = getProductFeeds();
        spyOn(mockCreativeService, 'getProductFeeds').and.returnValue(of(productFeeds));
        spyOn(underTest, 'initFileNames').and.stub();
    
        // when
        underTest.loadProductFeedList();

        // then
        expect(underTest.productFeedList).toEqual(productFeeds);
        expect(mockCreativeService.getProductFeeds).toHaveBeenCalled();
    });

    it('Method loadProductFeedList SHOULD set correct values WHEN the product feed is not found', () => {
        // given
        spyOn(mockCreativeService, 'getProductFeeds').and.returnValue(of( []));
        spyOn(underTest, 'initFileNames').and.stub();

        // when
        underTest.loadProductFeedList();

        // then
        expect(underTest.productFeedList).toEqual([]);
        expect(underTest.fileNameForSelector).toEqual( []);
    });

    it('Method initFileNames SHOULD set correct values WHEN called', () => {
        // given
        const fileNames = ['file1.csv', 'file2.csv'];
        const expectedFileNamesSelector = [new ItemGroup('file1.csv', 'file1.csv'), new ItemGroup('file2.csv', 'file2.csv')];
        spyOn(mockCreativeService, 'getProductFeedFileNames').and.returnValue(of( fileNames));

        // when
        underTest.initFileNames();

        // then
        expect(underTest.fileNameForSelector).toEqual(expectedFileNamesSelector);
    });

    it('Method loadCampaignName SHOULD set correct values WHEN the campaign not found', () => {
        // given
        spyOn(mockCampaignService, 'getCampaignName').and.returnValue(of(''));

        // when
        underTest.loadCampaignName();

        // then
        expect(underTest.campaignName).toEqual('');
    });

    it('Method loadCampaignName SHOULD set correct values WHEN the campaign is found', () => {
        // given
        const expected = 'campaignName';
        spyOn(mockCampaignService, 'getCampaignName').and.returnValue(of(expected));

        // when
        underTest.loadCampaignName();

        // then
        expect(underTest.campaignName).toEqual(expected);
    });

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed(12, 'fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed(13, 'Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed(14, 'Gadget', 'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac', 'filename03.csv', status.activate),
            new ProductFeed(15, 'Beauty & Health', 'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed', 'filename04.csv', status.activate),
            new ProductFeed(16, 'Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }
});

import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Observable, from, of } from 'rxjs';

import { AlertsService, CampaignService, CreativeService, ItemGroup, ProductFeed, status } from 'src/app';
import { AddProductFeedComponent } from 'src/app/istools/product-feed/add-product-feed/add-product-feed.component';

class MockActivatedRoute {
    params: Observable<any> = of({ campaignId: '1' });
}

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }
}

class MockCreativeService {
    insertProductFeed(campaignId: number, name: string, description: string, fileName: string): Observable<any> {
        return of(undefined);
    }

    getProductFeedFileNames(campaignId: number): Observable<string[]> {
        return null;
    }
}


class MockAlertService {
    showError() {
    }

    showSuccess(message: string) {
    }
}

describe('AddProductFeedComponent Test', () => {
    let underTest: AddProductFeedComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockAlertService = new MockAlertService();

    beforeEach(() => {
        mockActivatedRoute = {
            params: from([{ campaignId: '1' }])
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: AlertsService, useValue: mockAlertService }
            ]
        });
    });

    beforeEach(
        inject([ ActivatedRoute, CreativeService, CampaignService, AlertsService ],
            (
                activatedRoute: ActivatedRoute,
                creativeService: CreativeService,
                campaignService: CampaignService,
                alertsService: AlertsService
            ) => {
                underTest = new AddProductFeedComponent(activatedRoute, creativeService, campaignService, alertsService);
            })
    );

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        spyOn(underTest, 'loadProductFeedList').and.stub();
        spyOn(underTest, 'initFileNames').and.stub();
        mockActivatedRoute.params = of({ campaignId: 1 });
        spyOn(underTest, 'loadCampaignName').and.stub();
        
        // when
        underTest.ngOnInit();
        
        // then
        expect(underTest.campaignId).toBe(1);
        expect( underTest.loadProductFeedList ).toHaveBeenCalled();
        expect( underTest.loadCampaignName ).toHaveBeenCalled();
    });
    
    
    it('Method onFileNameChanged SHOULD set correct values WHEN called', () => {
        // given
        const selectedFileName = new ItemGroup('filenameB.csv');
        const productFeed = new ProductFeed(1, 'product', '', 'filenameA.csv', status.deactivate);
        
        // when
        underTest.onFileNameChanged(selectedFileName, productFeed);
        
        // then
        expect(underTest.selectedFileName).toBe(selectedFileName);
        expect(productFeed.fileName).toBe('filenameB.csv');
    });
    
    it('Method saveProductFeedDetails SHOULD set correct values WHEN called', () => {
        // given
        const productFeed = new ProductFeed(1, 'product', '', 'filenameA.csv', status.deactivate);
        spyOn(mockCreativeService, 'insertProductFeed').and.returnValue(of(1));
        spyOn(mockAlertService, 'showSuccess').and.stub();
        underTest.productFeedList = getProductFeeds();
        
        // when
        underTest.saveProductFeedDetails(productFeed);

        // then
        expect(underTest.productFeedList[5]).toBe(productFeed);
        expect(mockAlertService.showSuccess).toHaveBeenCalled();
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

    function getProductFeeds(): ProductFeed[] {
        return [
            new ProductFeed(1, 'fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed(2, 'Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed(3, 'Gadget', 'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac', 'filename03.csv', status.activate,),
            new ProductFeed(4, 'Beauty & Health', 'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed', 'filename04.csv', status.activate),
            new ProductFeed(5, 'Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate),
        ];
    }
});

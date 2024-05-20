import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import {Observable, from, of} from 'rxjs';
import { CampaignService, ItemGroup, ProductFeed, status} from 'src/app';
import { AddProductFeedComponent } from 'src/app/istools/product-feed/add-product-feed/add-product-feed.component';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }
}

describe('AddProductFeedComponent Test', () => {
    let underTest: AddProductFeedComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();

    beforeEach(() => {
        mockActivatedRoute = {
            params: from([{ campaignId: '1' }])
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
            ]
        });
    });

    beforeEach(
        inject([ActivatedRoute, CampaignService],
            (
                activatedRoute: ActivatedRoute,
                campaignService: CampaignService
            ) => {
                underTest = new AddProductFeedComponent(activatedRoute, campaignService);
            })
    );

    it('Method ngOnInit SHOULD call methods correctly WHEN called', () => {
        // given
        const campaignName = 'campaignName';
        spyOn(underTest, 'loadProductFeedList').and.stub();
        spyOn(underTest, 'initFileNames').and.stub();
        spyOn(mockActivatedRoute, 'params').and.stub();
        spyOn(underTest, 'loadCampaignName').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.loadProductFeedList ).toHaveBeenCalled();
        expect( underTest.loadCampaignName ).toHaveBeenCalled();
        expect( underTest.initFileNames ).toHaveBeenCalled();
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
            new ProductFeed('fashion', 'Nulla vitae dolor neque.', 'filename01.csv', status.activate),
            new ProductFeed('Hobbies', 'Suspendisse aliquam magna quis posuere scelerisque.', 'filename02.csv', status.activate),
            new ProductFeed('Gadget', 'Donec eu mollis ex. Aliquam ante velit, consectetur eget odio ac', 'filename03.csv', status.activate),
            new ProductFeed('Beauty & Health', 'Aenean efficitur hendrerit lectus, vitae convallis sem fermentum sed', 'filename04.csv', status.activate),
            new ProductFeed('Food', 'Nunc lacinia eget lorem eget gravida', 'filename05.csv', status.activate)
        ];
    }
});

import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { DetailsTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/details-tab';
import { Campaign, ProductFeed, QuickLink, TextLink, Item, ItemGroup, BrandBidding } from 'src/app/shared/models';
import { CampaignService, SiteService, LocalStorageService, CategoryService, PublisherAccountService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';

class MockCampaignService {
    getBrandBiddingKeywordsBy( campaignId: number ): Observable<BrandBidding> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return '';
    }
}

class MockCategoryService {
}

class MockPublisherAccountService {
    getCurrency(): Observable<String> { return null }
}

describe( 'DetailsTabComponent Test', () => {
    let underTest: DetailsTabComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCategoryService = new MockCategoryService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const campaignId: number = 111;
    const siteId: number = 2222;
    const approved: string = 'APPROVED';
    const rejected: string = 'REJECTED';
    const defaultValue = ' - ';
    const campaign: Campaign = new Campaign( campaignId, '' );

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach( inject( [CampaignService, SiteService, LocalStorageService, CategoryService, PublisherAccountService],
        ( campaignService: CampaignService,
            siteService: SiteService,
            localStorageService: LocalStorageService,
            categoryService: CategoryService,
            publisherAccountService: PublisherAccountService ) => {
            underTest = new DetailsTabComponent(
                campaignService,
                siteService,
                localStorageService,
                categoryService,
                publisherAccountService );
        }
    )
    );

    it( 'Method ngOnInit SHOULD call correct method WHEN called', () => {
        // given
        underTest.campaign = campaign;
        spyOn( underTest, 'setValues' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method setTrafficRestriction SHOULD should set correct values WHEN called', () => {
        // given
        underTest.campaign = campaign;
        underTest.campaign.selfConversion = 'NOT_ALLOWED';
        underTest.campaign.pointBack = true;

        // when
        underTest.setTrafficRestriction();

        // then
        expect( underTest.trafficRestrictions.length ).toEqual( 2 );
        assertValues( underTest.trafficRestrictions[0], 'Self Conversion', rejected );
        assertValues( underTest.trafficRestrictions[1], 'Incentive Traffic', approved );
    });

    it( 'Method setTargetDevices SHOULD should set correct values WHEN called', () => {
        // given
        underTest.campaign = campaign;
        underTest.campaign.deviceTypes = ['Android', 'iPhone'];

        // when
        underTest.setTargetDevices();

        // then
        expect( underTest.targetDevices.length ).toEqual( 5 );
        assertValues( underTest.targetDevices[0], 'PC', rejected );
        assertValues( underTest.targetDevices[1], 'Android', approved );
        assertValues( underTest.targetDevices[2], 'iPhone', approved );
        assertValues( underTest.targetDevices[3], 'Android Tablet', rejected );
        assertValues( underTest.targetDevices[4], 'iPad', rejected );
    });

    it( 'Method setCategories SHOULD should set correct values WHEN campaign has 1 main category', () => {
        // given
        underTest.campaign = campaign;
        const items: Item[] = [new Item( 'intemName', 'itemValue' )];
        underTest.campaign.categories = [new ItemGroup( 'name', 'vale', items, true )];

        // when
        underTest.setCategories();

        // then
        expect( underTest.subCategories ).toEqual( items );
    });


    it( 'Method setCategories SHOULD should set correct values WHEN campaign has more than 1 main category', () => {
        // given
        underTest.campaign = campaign;
        const items: Item[] = [];
        underTest.campaign.categories = [new ItemGroup( 'name', 'value', items, true ), new ItemGroup( 'name1', 'value', items, true )];

        // when
        underTest.setCategories();

        // then
        expect( underTest.subCategories ).toEqual( [] );
    });

    it( 'Method getDisplayLanguageValue SHOULD return description WHEN localLanguageCode is lowercase of localCountyrCode and both descriptions are not empty string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a local description.';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        Assert.assertSame( description, actual );
    });

    it( 'Method getDisplayLanguageValue SHOULD return english description WHEN localLanguageCode is lowercase of localCountyrCode and discription is empy string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        Assert.assertSame( englishDescription, actual );
    });

    it( 'Method getDisplayLanguageValue SHOULD return empty string WHEN languageCode is lowercase of localCountyrCode and both descriptions are empty string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        assertDefaultString( actual );
    });

    it( 'Method getDisplayLanguageValue SHOULD return english description WHEN languageCode is not lowercase of localCountyrCode and both descriptions are not empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a local description.';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        Assert.assertSame( englishDescription, actual );
    });

    it( 'Method getDisplayLanguageValue SHOULD return description WHEN languageCode is not lowercase of localCountyrCode and english description is empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a description.';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        Assert.assertSame( description, actual );
    });

    it( 'Method getDisplayLanguageValue SHOULD return empty string WHEN languageCode is not lowercase of localCountyrCode and both descriptions are empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayLanguageValue( description, englishDescription );

        // then
        assertDefaultString( actual );
    });

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        //given
        const expectedCurrencyCode = "THB";
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( mockPublisherAccountService.getCurrency ).toHaveBeenCalled();
        expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
    });

    it( 'Method setBrandBiddingDetection SHOULD not call API WHEN campaign status is terminated', () => {
        //given
        underTest.campaign = campaign;
        underTest.campaign.campaignStatus = 'TERMINATED';
        const brandBidding: BrandBidding = new BrandBidding( ['keyword'] );
        spyOn( mockCampaignService, 'getBrandBiddingKeywordsBy' ).and.returnValue( Observable.of( brandBidding ) );

        // when
        underTest.setBrandBiddingDetection();

        // then
        expect( mockCampaignService.getBrandBiddingKeywordsBy ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isShowBrandBiddingDetection ).toBeFalsy();
    });

    it( 'Method setBrandBiddingDetection SHOULD call API WHEN campaign status is not terminated', () => {
        //given
        underTest.campaign = campaign;
        underTest.campaign.campaignStatus = 'RUNNING';
        const brandBidding: BrandBidding = new BrandBidding( ['keyword'] );
        spyOn( mockCampaignService, 'getBrandBiddingKeywordsBy' ).and.returnValue( Observable.of( brandBidding ) );

        // when
        underTest.setBrandBiddingDetection();

        // then
        expect( mockCampaignService.getBrandBiddingKeywordsBy ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isShowBrandBiddingDetection ).toBeTruthy();
        assertValues( underTest.brandBiddingDetection, 'Brand Bidding', rejected );
    });

    function assertValues( item: Item, name?: string, value?: number | string ) {
        expect( item.name ).toEqual( name );
        expect( item.value ).toEqual( value );
    }

    function assertDefaultString( actual: string ) {
        expect( actual ).not.toBeNull();
        expect( actual.length ).toBe( 3 );
        expect( actual ).toEqual( ' - ' );
    }
});

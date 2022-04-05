import { TestBed, inject } from '@angular/core/testing';
import { ItemGroup, Checkbox, Item, Campaign, BrandBidding } from '../../../../app/shared/models';
import { CheckboxNamesPipe, ItemValuesPipe } from '../../../../app/shared/pipes';
import { ApiService, CampaignService } from '../../../../app/shared/services';
import { Assert } from '../../../assert';
import { of, Observable } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

export class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return "";
    }
};

describe( 'CampaignService Test', () => {
    let underTest: CampaignService;
    const mockApiService = new MockApiService();
    const mockCheckboxNamesPipe = new CheckboxNamesPipe();
    const mockItemValuesPipe = new ItemValuesPipe();

    const keyword = '';
    const selectedCampaignCategories = [];
    const selectedCampaignTypes = [];
    const selectedCountries = [];

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService },
                { provide: CheckboxNamesPipe, useValue: mockCheckboxNamesPipe },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe }
            ]
        });
    });

    beforeEach(
        inject( [ApiService, CheckboxNamesPipe, ItemValuesPipe], (
            apiService: ApiService,
            checkboxNamesPipe: CheckboxNamesPipe,
            itemValuesPipe: ItemValuesPipe) => {
                underTest = new CampaignService(
                        apiService,
                        checkboxNamesPipe,
                        itemValuesPipe);
            }
    ));

    it( 'Method listRunningCampaignsName SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const expected: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const url: string = '/v1/campaigns/running/names-ids';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listRunningCampaignsName();

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method findCampaignStatus SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaignId = 13;
        const url: string = '/v1/publishers/me/campaigns/campaign-status?campaignId=13';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.findCampaignStatus( campaignId );

        // then
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method searchCampaigns SHOULD return call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 13;
        const keyword = "keyword";
        const isGlobalPublisher = true;
        const selectedCategories: ItemGroup[] = [
            new ItemGroup( 'test', 1 )
        ];
        const selectedCampaignTypes: Checkbox[] = [
            new Checkbox( 'CPC', true ),
            new Checkbox( 'CPL', false ),
            new Checkbox( 'CPA', false )
        ];
        const selectedAffiliationStatuses: Checkbox[] = [
            new Checkbox( 'Pending', true ),
            new Checkbox( 'Approved', true ),
            new Checkbox( 'Rejected', false )
        ];
        const selectedCountriesCodes: Checkbox[] = [
            new Checkbox( 'SG', true ),
            new Checkbox( 'TH', true ),
            new Checkbox( 'VN', false )
        ];
        const url: string = '/v1/campaigns?siteId=13&limit=1000&page=1&categories=1&campaignTypes=CPC||&affiliationStatuses=Pending|Approved|&countryCodes=SG|TH|&keyword=keyword';
        spyOn( mockItemValuesPipe, 'transform' ).and.callThrough();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.searchCampaigns( siteId, keyword, selectedCategories, selectedCampaignTypes, selectedAffiliationStatuses, selectedCountriesCodes );

        // then
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method listFastestGrowingCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1;
        const testCampaign: Campaign = new Campaign( 1, 'test' );
        testCampaign.imageUrl = 'imageUrl';
        testCampaign.categories = [new Item( 'Travel & Leisure', 1 )];
        testCampaign.affiliatedDate = new Date( '2018-01-01' );
        testCampaign.appliedDate = new Date( '2018-02-09' );
        testCampaign.rejectedDate = new Date( '2018-06-06' );
        testCampaign.affiliationStatus = 'NEW';
        const expected: Campaign[] = [testCampaign];
        const url: string = '/v1/publishers/me/sites/1/campaigns/fastest-growing-summary';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listFastestGrowingCampaigns(siteId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method listTopCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1;
        const testCampaign: Campaign = new Campaign( 1, 'test' );
        testCampaign.imageUrl = 'imageUrl';
        testCampaign.categories = [new Item( 'Travel & Leisure', 1 )];
        testCampaign.affiliatedDate = new Date( '2018-01-01' );
        testCampaign.appliedDate = new Date( '2018-02-09' );
        testCampaign.rejectedDate = new Date( '2018-06-06' );
        testCampaign.affiliationStatus = 'NEW';
        const expected: Campaign[] = [testCampaign];
        const url: string = '/v1/publishers/me/sites/1/campaigns/top-summary';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listTopCampaigns(siteId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    })

    it( 'Method listPausedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1;
        const expected: Campaign[] = [ createCampaign() ];
        const testCampaign: Campaign = new Campaign( 1, 'test' );
        testCampaign.imageUrl = 'imageUrl';
        testCampaign.categories = [new Item( 'Travel & Leisure', 1 )];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listPausedCampaigns(siteId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/sites/1/campaigns/paused-summary' );
    });

   

    it( 'Method listTerminatedCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const siteId = 1;
        const expected: Campaign[] = [ createCampaign() ];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listTerminatedCampaigns( siteId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/sites/1/campaigns/terminated-summary' );
    });

    it( 'Method listFeaturedCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const siteId = 1;
        const expected: Campaign[] =  [ createCampaign() ];
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listFeaturedCampaigns( siteId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/publishers/me/sites/1/campaigns/featured-summary' );
    });

    it( 'Method listAffiliatedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1;

        const expected: Campaign[] = [new Campaign( 1, 'test' )];
        const url: string = '/v1/publishers/me/sites/1/campaigns/affiliated';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( '' );

        // when
        const actual = underTest.listAffiliatedCampaigns( siteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );

        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method createListCampaignParameter SHOULD return empty WHEN all search conditions are empty', () => {
        // given
        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [];
        const targetSeparator = '?';

        const expected = '';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    })

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by keyword', () => {
        // given
        const keyword = 'keyword';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [];
        const targetSeparator = '?';

        const expected = '?keyword=keyword';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    })

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCampaignCategories', () => {
        // given
        const keyword = '';
        const selectedCampaignCategories = [new Item( 'Travel & Leisure', 1 )];
        const selectedCampaignTypes = [];
        const selectedCountries = [];
        const targetSeparator = '?';

        const expected = '?categories=1';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    })

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCampaignTypes', () => {
        // given
        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [new Item( 'CPA', 0 )];
        const selectedCountries = [];
        const targetSeparator = '?';

        const expected = '?campaignTypes=0';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    })

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCountries', () => {
        // given
        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [new Item( 'IDN', 'IDN' )];
        const targetSeparator = '?';

        const expected = '?customerCountries=IDN';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    })

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN all search conditions are not empty', () => {
        // given
        const keyword = 'keyword';
        const selectedCampaignCategories = [new Item( 'Travel & Leisure', 1 )];
        const selectedCampaignTypes = [new Item( 'CPA', 0 )];
        const selectedCountries = [new Item( 'IND', 'IDN' )];
        const targetSeparator = '?';

        const expected = '?keyword=keyword&categories=1&campaignTypes=0&customerCountries=IDN';

        // when
        const actual = underTest.createListCampaignParameter(  keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    });

    it( 'Method listRejectedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1111;

        const expected: Campaign[] = [ new Campaign( 111, 'testCampaignForListRejectedCampaigns' ) ];
        const url: string = '/v1/publishers/me/sites/1111/campaigns/rejected?parameters';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( '?parameters' );

        // when
        const actual = underTest.listRejectedCampaigns( siteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method listUnaffiliatedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 1;
        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [];

        const expected: Campaign[] = [new Campaign( 1, 'test' )];
        const url: string = '/v1/publishers/me/sites/1/campaigns/unaffiliated?limit=1000&page=1';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( '' );

        // when
        const actual = underTest.listUnaffiliatedCampaigns( siteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method listAppliedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const siteId = 2222;
        const expected: Campaign[] = [ new Campaign( 222, 'testCampaignForListAppliedCampaigns' ) ];
        const url: string = '/v1/publishers/me/sites/2222/campaigns/applied?parameters';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( '?parameters' );

        // when
        const actual = underTest.listAppliedCampaigns( siteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    });

    it( 'Method getBrandBiddingKeywordsBy SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaignId = 2222;
        const expected: BrandBidding = new BrandBidding( ['keyword'] );
        const url: string = '/v1/publishers/me/campaigns/2222/brand-bidding/keywords';
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );

        // when
        const actual = underTest.getBrandBiddingKeywordsBy( campaignId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        Assert.assertSame( expected, actual );
    });

    function createCampaign(): Campaign {
        const campaign: Campaign = new Campaign( 1, 'test campaign name' );
        campaign.imageUrl = 'campaign image url';
        campaign.categories = [ new Item( 'Travel & Leisure', 1 ) ];
        return campaign;
    }
});

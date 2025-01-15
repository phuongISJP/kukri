import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    BrandBidding,
    Campaign,
    CampaignService,
    FindCampaignListRequest,
    ItemGroup,
    MomentService,
    Reward,
    rewardType
} from '../../../../app';
import { Assert } from '../../../assert';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return null;
    }
}

export class MockMomentService {

}

describe( 'CampaignService Test', () => {
    let underTest: CampaignService;
    const mockApiService = new MockApiService();
    const mockMomentService = new MockMomentService();

    const siteId = 1;
    const keyword = '';
    const selectedCampaignCategories = '';
    const selectedCampaignTypes = '';
    const selectedCampaignApplications = '';
    const selectedCountries = '';
    const campaignParameters = '?parameters';

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ApiService, useValue: mockApiService },
                { provide: MomentService, useValue: mockMomentService },
            ]
        } );
    } );

    beforeEach(
        inject( [ApiService, MomentService], (
            apiService: ApiService, momentService: MomentService) => {
                underTest = new CampaignService(
                        apiService, momentService);
            }
        ) );

    it( 'Method listAffiliatedCampaignsName SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const propertyId = 1;
        const expected: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const url = '/v1/publishers/me/campaigns/affiliated/names?siteId=1';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listAffiliatedCampaignsName( propertyId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listAffiliatedRejectedProhibitedCampaignsName SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const propertyId = 1;
        const expected: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const url = '/v1/publishers/me/campaigns/affiliated-rejected-prohibited/names?siteId=1';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listAffiliatedRejectedProhibitedCampaignsName( propertyId );

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listRunningCampaignsName SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const expected: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const url = '/v1/campaigns/running/names-ids';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.listRunningCampaignsName();

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method findCampaignStatus SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaignId = 13;
        const url = '/v1/publishers/me/campaigns/campaign-status?campaignId=13';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );

        // when
        const actual = underTest.findCampaignStatus( campaignId );

        // then
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        } );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listFastestGrowingCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/fastest-growing-summary?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listFastestGrowingCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listTopCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/top-summary?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listTopCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listPausedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/paused-summary?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listPausedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listTerminatedCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/terminated-summary?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listTerminatedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listFeaturedCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/featured-summary?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listFeaturedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listAffiliatedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/affiliated?parameters';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listAffiliatedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method createListCampaignParameter SHOULD return empty WHEN all search conditions are empty', () => {
        // given
        const targetSeparator = '?';
        const expected = '';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by keyword', () => {
        // given
        const searchKey = 'keyword';
        const targetSeparator = '?';
        const expected = '?keyword=keyword';
        const conditions = new FindCampaignListRequest( siteId, searchKey,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCampaignCategories', () => {
        // given
        const searchKey = '';
        const campaignCategories = '1';
        const targetSeparator = '?';
        const conditions = new FindCampaignListRequest( siteId, searchKey,
            campaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );

        const expected = '?categories=1';

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCampaignTypes', () => {
        // given
        const campaignTypes = '0';
        const targetSeparator = '?';
        const expected = '?campaignTypes=0';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, campaignTypes,
            selectedCampaignApplications, selectedCountries );

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedApplications', () => {
        // given
        const campaignApplications = 'WEB_ONLY';
        const targetSeparator = '?';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            campaignApplications, selectedCountries );
        const expected = '?campaignApplications=WEB_ONLY';

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN searching by selectedCountries', () => {
        // given
        const countries = 'IDN';
        const targetSeparator = '?';
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, countries );
        const expected = '?customerCountries=IDN';

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method createListCampaignParameter SHOULD return correct parameter WHEN all search conditions are not empty', () => {
        // given
        const searchKey = 'keyword';
        const campaignCategories = '1';
        const campaignTypes = '0';
        const campaignApplications = 'MOBILE_APP_ONLY';
        const countries = 'IDN';
        const conditions = new FindCampaignListRequest( siteId, searchKey,
            campaignCategories, campaignTypes,
            campaignApplications, countries );
        const targetSeparator = '?';
        const expected = '?keyword=keyword&categories=1&campaignTypes=0&campaignApplications=MOBILE_APP_ONLY&customerCountries=IDN';

        // when
        const actual = underTest.createListCampaignParameter( conditions, targetSeparator );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method listRejectedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/rejected?parameters';
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listRejectedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listUnaffiliatedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const startIndex = 0;
        const size = 18;
        const url = '/v1/publishers/me/sites/1/campaigns/unaffiliated?parameters';
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );

        // when
        const actual = underTest.listUnaffiliatedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
    } );

    it( 'Method listAppliedCampaigns SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const conditions = new FindCampaignListRequest( siteId, keyword,
            selectedCampaignCategories, selectedCampaignTypes,
            selectedCampaignApplications, selectedCountries );
        const campaigns: Campaign[] = [createCampaign()];
        const expected = of( campaigns );
        const url = '/v1/publishers/me/sites/1/campaigns/applied?parameters';
        spyOn( underTest, 'createListCampaignParameter' ).and.returnValue( campaignParameters );
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );

        // when
        const actual = underTest.listAppliedCampaigns( conditions );

        // then
        expect( actual ).toBe( expected );
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );

    } );

    it( 'Method getBrandBiddingKeywordsBy SHOULD call correct API request and return correct data WHEN called', () => {
        // given
        const campaignId = 2222;
        const expected: BrandBidding = new BrandBidding( ['keyword'] );
        const url = '/v1/publishers/me/campaigns/2222/brand-bidding/keywords';
        spyOn( mockApiService, 'getData' ).and.returnValue( expected );

        // when
        const actual = underTest.getBrandBiddingKeywordsBy( campaignId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        Assert.assertSame( expected, actual );
    } );

    it( 'Method detectUpsizedRewards SHOULD return upsizedRewards WHEN campaign has defaultRewards', () => {
        // given
        const campaign = new Campaign(
            1111,
            'campaign',
        );

        campaign.defaultRewards = [
            new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                true, null, null ),
            new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                false, true, null, null )
        ];
        campaign.categoryRewards = [];
        const expected = campaign.defaultRewards;

        // when
        const actual = underTest.detectUpsizedRewards( campaign );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN campaign has categoryRewards', () => {
        // given
        const campaign = new Campaign(
            1111,
            'campaign',
        );
        campaign.defaultRewards = [];
        campaign.categoryRewards = [
            {
                maxReward: new Reward(
                    'rw1', rewardType.cpaSales, 'type', 1, null,
                    '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                    true, null, null
                ),
                allCategoryRewards: [
                    new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                        true, null, null ),
                    new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                        false, true, null, null )
                ]
            }
        ];
        const expected = campaign.categoryRewards[0].allCategoryRewards;

        // when
        const actual = underTest.detectUpsizedRewards( campaign );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN campaign has defaultRewards and categoryRewards', () => {
        // given
        const campaign = new Campaign(
            1111,
            'campaign',
        );
        campaign.categoryRewards = [
            {
                maxReward: new Reward(
                    'rw1', rewardType.cpaSales, 'type', 1, null,
                    '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                    true, null, null
                ),
                allCategoryRewards: [
                    new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                        true, null, null ),
                    new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                        false, true, null, null )
                ]
            }
        ];
        campaign.defaultRewards = [
            new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                true, null, null ),
            new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                false, true, null, null )
        ];
        const expected = campaign.defaultRewards.concat( campaign.categoryRewards[0].allCategoryRewards );

        // when
        const actual = underTest.detectUpsizedRewards( campaign );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN value has no defaultRewards and categoryRewards', () => {
        // given
        const campaign = new Campaign(
            1111,
            'campaign',
        );
        campaign.defaultRewards = [];
        campaign.categoryRewards = [];
        const expected: Reward[] = [];

        // when
        const actual = underTest.detectUpsizedRewards( campaign );

        // then
        expect( actual ).toEqual( expected );
    } );

    function createCampaign(): Campaign {
        const campaign: Campaign = new Campaign( 1, 'test campaign name' );
        campaign.imageUrl = 'campaign image url';
        campaign.categories = [new ItemGroup( 'Travel & Leisure', 1 )];
        return campaign;
    }
} );

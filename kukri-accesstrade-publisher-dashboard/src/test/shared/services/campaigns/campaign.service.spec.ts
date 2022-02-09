import { TestBed, inject } from '@angular/core/testing';
import { ItemGroup, Checkbox, Item, Campaign } from '../../../../app/shared/models';
import { CheckboxNamesPipe, ItemValuesPipe } from '../../../../app/shared/pipes';
import { ApiService, CampaignService } from '../../../../app/shared/services';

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

    it( 'Method listRunningCampaignsName SHOULD return call correct API request and correct data WHEN called', () => {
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

    it( 'Method findCampaignStatus SHOULD return call correct API request and correct data WHEN called', () => {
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

    it( 'Method searchCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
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

    it( 'Method listFastestGrowingCampaigns SHOULD call correct API request and returncorrect data WHEN called', () => {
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

    it( 'Method listTopCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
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

    it( 'Method listPausedCampaigns SHOULD return call correct API request and correct data WHEN called', () => {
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


    function createCampaign(): Campaign {
        const campaign: Campaign = new Campaign( 1, 'test campaign name' );
        campaign.imageUrl = 'campaign image url';
        campaign.categories = [ new Item( 'Travel & Leisure', 1 ) ];
        return campaign;
    }
});

import { inject, TestBed } from '@angular/core/testing';
import { CampaignService, ApiService } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }

    postDataAndGetResponseStatus( path: string ): Observable<any> {
        return of( path );
    }

    getPlainText( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'CampaignService Test', () => {
    let underTest: CampaignService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [CampaignService,
                { provide: ApiService, useValue: mockApiService }]
        });
    });

    beforeEach( inject( [CampaignService], ( campaignService: CampaignService ) => {
        underTest = campaignService;
    }) );

    it( 'Method getCampaignsAvailableForInfluencer SHOULD return correct data WHEN called', () => {
        // given
        const siteId = '20011';
        const expected = '/v1/publishers/me/campaigns/availableForInfluencers/20011';

        // when
        const actual = underTest.getCampaignsAvailableForInfluencer(siteId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method getCampaignDetails SHOULD return correct data WHEN called', () => {
        // given
        const siteId = 20011;
        const campaignId = 10;
        const expected = '/v1/campaigns/10?siteId=20011';

        // when
        const actual = underTest.getCampaignDetails(siteId, campaignId);

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method isAffiliated SHOULD call method with correct parameters WHEN called', () => {
        // given
        spyOn( mockApiService, 'getData' ).and.returnValue( of( true ) );
        const campaignId: number = 3;
        const siteId: number = 123;
        const expected = `/v1/publishers/me/campaigns/${campaignId}/sites/${siteId}/is-affiliated`;

        // when
        const actual = underTest.isAffiliated( campaignId, siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( expected );
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        } );
    } );

    it( 'Method getInfluencerCampaignDescription SHOULD return correct data WHEN called', () => {
        // given
        const campaignId: number = 10;
        const expected = `/v1/campaigns/influencer-description/${campaignId}`;

        // when
        const actual = underTest.getInfluencerCampaignDescription(campaignId);

        // then
        actual.subscribe( value => {
            expect( value ).toBe( expected );
        });
    });
} );

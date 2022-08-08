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

    it( 'Method applyCampaignsAndGetResponseStatus SHOULD call method with correct parameters WHEN called', () => {
        // given
        const url: string = '/v1/campaigns/affiliate';
        spyOn( mockApiService, 'postDataAndGetResponseStatus' ).and.returnValue( of( true ) );
        const siteId: number = 123;
        const campaignIds: number[] = [2,3];
        const expected = {
            "siteId": siteId,
            "campaignIds": campaignIds
        };

        // when
        const actual = underTest.applyCampaignsAndGetResponseStatus(siteId, campaignIds);

        // then
        expect( mockApiService.postDataAndGetResponseStatus ).toHaveBeenCalledWith( url, expected );
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        } );
    });

    it( 'Method applyCampaignsAndGetResponseStatus SHOULD call method with correct parameters WHEN called', () => {
        // given
        const url: string = '/v1/campaigns/affiliate';
        spyOn( mockApiService, 'postDataAndGetResponseStatus' ).and.returnValue( of( true ) );
        const campaignId: number = 3;
        const siteId: number = 123;
        const expected = `/v1/publishers/me/campaigns/${campaignId}/sites/${siteId}/is-affiliated`;

        // when
        const actual = underTest.isAffiliated( campaignId, siteId );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            expect( value ).toBeTruthy();
        } );
    } );
} );

import { inject, TestBed } from '@angular/core/testing';
import { CampaignService, ApiService } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getData( path: string ): Observable<any> {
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
        const expected = '/v1/publishers/me/campaigns/availableForInfluencers';

        // when
        const actual = underTest.getCampaignsAvailableForInfluencer();

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });
});

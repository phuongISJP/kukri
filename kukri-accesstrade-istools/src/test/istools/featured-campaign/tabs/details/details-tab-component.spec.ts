import { inject, TestBed } from '@angular/core/testing';
import { Router } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import { FeaturedCampaign, Item } from 'src/app/shared/models';
import { DetailsTabComponent } from 'src/app/istools/featured-campaign/tabs/details';

class MockRouter {}

describe( 'DetailsTabComponent Test', () => {
    let underTest: DetailsTabComponent;
    const mockRouter = new MockRouter();

    const maxFeaturedCampaignSize: number = 6;
    const featuredCampaign1: FeaturedCampaign = createFeaturedCampaign(1, 111, 'campaign name 1');
    const featuredCampaign2: FeaturedCampaign = createFeaturedCampaign(2, 222, 'campaign name 2');
    const featuredCampaign3: FeaturedCampaign = createFeaturedCampaign(3, 333, 'campaign name 3');
    const featuredCampaign4: FeaturedCampaign = createFeaturedCampaign(4, 444, 'campaign name 4');
    const featuredCampaign5: FeaturedCampaign = createFeaturedCampaign(5, 555, 'campaign name 5');
    const featuredCampaign6: FeaturedCampaign = createFeaturedCampaign(6, 666, 'campaign name 6');

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ { provide: Router, useValue: mockRouter } ]
        });
    });

    beforeEach( inject( [ Router ], ( router: Router ) => {
        underTest = new DetailsTabComponent( router );
    }) );

    it( 'Method ngOnInit SHOULD call initFeaturedCampaigns method WHEN called', () => {
        // given
        spyOn( underTest, 'initFeaturedCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initFeaturedCampaigns ).toHaveBeenCalled();
    } );

    it( 'Method initFeaturedCampaigns SHOULD do nothing WHEN featured campaigns size is max featured campaign size', () => {
        // given
        underTest.featuredCampaigns = [
            featuredCampaign1,
            featuredCampaign2,
            featuredCampaign3,
            featuredCampaign4,
            featuredCampaign5,
            featuredCampaign6,
        ];

        // when
        underTest.initFeaturedCampaigns();

        // then
        expect( underTest.featuredCampaigns.length ).toBe( maxFeaturedCampaignSize );
        expect( underTest.featuredCampaigns[0] ).toBe( featuredCampaign1 );
        expect( underTest.featuredCampaigns[1] ).toBe( featuredCampaign2 );
        expect( underTest.featuredCampaigns[2] ).toBe( featuredCampaign3 );
        expect( underTest.featuredCampaigns[3] ).toBe( featuredCampaign4 );
        expect( underTest.featuredCampaigns[4] ).toBe( featuredCampaign5 );
        expect( underTest.featuredCampaigns[5] ).toBe( featuredCampaign6 );
    } );

    it( 'Method initFeaturedCampaigns SHOULD add empty featured campaigns WHEN featured campaign size less than not max featured campaign size', () => {
        // given
        underTest.featuredCampaigns = [
            featuredCampaign1,
            featuredCampaign2,
            featuredCampaign3
        ];

        // when
        underTest.initFeaturedCampaigns();

        // then
        expect( underTest.featuredCampaigns.length ).toBe( maxFeaturedCampaignSize );
        expect( underTest.featuredCampaigns[0] ).toBe( featuredCampaign1 );
        expect( underTest.featuredCampaigns[1] ).toBe( featuredCampaign2 );
        expect( underTest.featuredCampaigns[2] ).toBe( featuredCampaign3 );
        assertFeaturedCampaign( underTest.featuredCampaigns[3], 4 );
        assertFeaturedCampaign( underTest.featuredCampaigns[4], 5 );
        assertFeaturedCampaign( underTest.featuredCampaigns[5], 6 );
    } );

    function createFeaturedCampaign( index: number, campaignId:number, campaignName: string ) {
        return new FeaturedCampaign( index, campaignId, campaignName );
    }

    function assertFeaturedCampaign( actual: FeaturedCampaign, index: number ) {
        expect( actual ).not.toBeNull();
        expect( actual.index ).toBe( index );
        expect( actual.campaignId ).toBe( 0 );
        expect( actual.campaignName ).toBe( '' );
    }
});
import { HttpErrorResponse } from "@angular/common/http";
import { inject, TestBed } from '@angular/core/testing';
import { Router } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import { FeaturedCampaign, Item } from 'src/app/shared/models';
import { CampaignService } from 'src/app/shared/services';
import { EditTabComponent } from 'src/app/istools/featured-campaign/tabs/edit';

class MockCampaignService {
    upsertFeaturedCampaigns( campaignIds: number[], countryCode: string ): Observable<any> {
        return null;
    }

    getCampaigns( inputCondition: string, countryCode: string ): Observable<any> {
        return null;
    }
}

class MockRouter {
}

describe( 'BaseComponent Test', () => {
    let underTest: EditTabComponent;
    const mockCampaignService = new MockCampaignService();
    const mockRouter = new MockRouter();

    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );

    const countryCode: string = 'MY';

    const campaignId1: number = 11;
    const campaignId2: number = 22;
    const campaignId3: number = 33;
    const campaignId4: number = 44;
    const campaignId5: number = 55;
    const campaignId222 = 222;

    const campaignName1: string = 'campaign1';
    const campaignName2: string = 'campaign2';
    const campaignName3: string = 'campaign3';
    const campaignName4: string = 'campaign4';
    const campaignName5: string = 'campaign5';
    const campaignName222 = 'campaignName222';

    const campaignIds: any = [campaignId1, campaignId2, campaignId3, campaignId4, campaignId5 ];

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [ CampaignService, Router ],
        ( campaignService: CampaignService, router: Router ) => {
            underTest = new EditTabComponent( campaignService, router );
        }) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'loadSelectedCampaigns' ).and.stub();
        spyOn( underTest, 'initSearchedCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();
        
        // then
        expect( underTest.loadSelectedCampaigns ).toHaveBeenCalled();
        expect( underTest.initSearchedCampaigns ).toHaveBeenCalled();
    } );

    it( 'Method loadSelectedCampaigns SHOULD set correct data WHEN called', () => {
        // given
        const featuredCampaign1: FeaturedCampaign = new FeaturedCampaign( 1, campaignId1, campaignName1 );
        const featuredCampaign2: FeaturedCampaign = new FeaturedCampaign( 2, campaignId2, campaignName2 );
        const featuredCampaigns: FeaturedCampaign[] = [ featuredCampaign1, featuredCampaign2 ];
        underTest.featuredCampaigns = featuredCampaigns;

        // when
        underTest.loadSelectedCampaigns();

        // then
        expect( underTest.selectedCampaignNames[0].campaignNames[0].name ).toBe( campaignName1 );
        expect( underTest.selectedCampaignNames[0].campaignNames[0].value ).toBe( campaignId1 );
        expect( underTest.selectedCampaignNames[1].campaignNames[0].name ).toBe( campaignName2 );
        expect( underTest.selectedCampaignNames[1].campaignNames[0].value ).toBe( campaignId2 );
        expect( underTest.selectedCampaignNames[2].campaignNames.length ).toBe( 0 );
        expect( underTest.selectedCampaignNames[3].campaignNames.length ).toBe( 0 );
        expect( underTest.selectedCampaignNames[4].campaignNames.length ).toBe( 0 );
        expect( underTest.selectedCampaignNames[5].campaignNames.length ).toBe( 0 );
    } );

    it( 'Method initSearchedCampaigns SHOULD set correct data WHEN called', () => {
        // when
        underTest.initSearchedCampaigns();

        // then
        expect( underTest.inputConditions.length ).toBe( 6 );
        expect( underTest.inputConditions[0] ).toBe( '' );
        expect( underTest.inputConditions[1] ).toBe( '' );
        expect( underTest.inputConditions[2] ).toBe( '' );
        expect( underTest.inputConditions[3] ).toBe( '' );
        expect( underTest.inputConditions[4] ).toBe( '' );
        expect( underTest.inputConditions[5] ).toBe( '' );
        expect( underTest.searchedCampaignNames[0].campaignNames.length ).toBe( 0 );
        expect( underTest.searchedCampaignNames[1].campaignNames.length ).toBe( 0 );
        expect( underTest.searchedCampaignNames[2].campaignNames.length ).toBe( 0 );
        expect( underTest.searchedCampaignNames[3].campaignNames.length ).toBe( 0 );
        expect( underTest.searchedCampaignNames[4].campaignNames.length ).toBe( 0 );
        expect( underTest.searchedCampaignNames[5].campaignNames.length ).toBe( 0 );
    } );

    it( 'Method onCampaignChanged SHOULD set correct data WHEN existing campaignNames length is zero', () => {
        // given
        const index: number = 5;
        const campaignId = 66;
        const campaingnName = 'campaignName6';
        const selectedCampaignName6: Item = new Item( campaingnName, campaignId );
        const selectedCampaignNames6: Item[] = [ selectedCampaignName6 ];

        underTest.selectedCampaignNames = createCampaignNames();

        // when
        underTest.onCampaignChanged( selectedCampaignNames6, index );

        // then
        expect( underTest.selectedCampaignNames[index].campaignNames[0].name ).toBe( '[66] campaignName6' );
        expect( underTest.selectedCampaignNames[index].campaignNames[0].value ).toBe( campaignId );
    } );

    it( 'Method onCampaignChanged SHOULD set correct data WHEN existing campaignNames length is not zero existing selected campaign names value is not given selected campaign names value', () => {
        // given
        const index: number = 1;
        const selectedCampaignName2: Item = new Item( campaignName2, campaignId2 );
        const selectedCampaignName222: Item = new Item( campaignName222, campaignId222 );
        const selectedCampaignNames2: Item[] = [ selectedCampaignName2, selectedCampaignName222 ];

        underTest.selectedCampaignNames = createCampaignNames();

        // when
        underTest.onCampaignChanged( selectedCampaignNames2, index );

        // then
        expect( underTest.selectedCampaignNames[index].campaignNames[0].name ).toBe( '[222] campaignName222' );
        expect( underTest.selectedCampaignNames[index].campaignNames[0].value ).toBe( campaignId222 );
    } );

    it( 'Method onCampaignChanged SHOULD not set correct data WHEN existing campaignNames length is not zero and existing selected campaign names value is given selected campaign names value', () => {
        // given
        const index: number = 1;
        const selectedCampaignName2: Item = new Item( campaignName2, campaignId2 );
        const selectedCampaignName222: Item = new Item( campaignName222, campaignId222 );
        const selectedCampaignNames2: Item[] = [ selectedCampaignName222, selectedCampaignName2 ];

        underTest.selectedCampaignNames = createCampaignNames();

        // when
        underTest.onCampaignChanged( selectedCampaignNames2, index );

        // then
        expect( underTest.selectedCampaignNames[index].campaignNames[0].name ).toBe( campaignName2 );
        expect( underTest.selectedCampaignNames[index].campaignNames[0].value ).toBe( campaignId2 );
    } );

    it( 'Method onCampaignChanged SHOULD set empty WHEN existing campaignNames length is not zero and given selected campaign names length is zero', () => {
        // given
        const index: number = 1;
        const selectedCampaignNames2: Item[] = [];

        underTest.selectedCampaignNames = createCampaignNames();

        // when
        underTest.onCampaignChanged( selectedCampaignNames2, index );

        // then
        expect( underTest.selectedCampaignNames[index].campaignNames.length ).toBe( 0 );
    } );

    it( 'Method loadCampaigns SHOULD set correct data WHEN campaign is found', () => {
        // given
        const index = 0;
        const inputConditions: string[] = [ 'condition1', 'condition2' ];
        const campaignName: string = 'campaign name';
        const campaignId: number = 1111;
        const campaignDetail: Item = new Item( campaignName, campaignId );
        const campaignDetails: Item[] = [ campaignDetail ];

        underTest.inputConditions = inputConditions;
        underTest.isLoading = true;
        underTest.searchedCampaignNames = createCampaignNames();
        underTest.selectedCountryCode = countryCode;

        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( of( campaignDetails ) );

        // when
        underTest.loadCampaigns( campaignName, index );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.inputConditions[index] ).toBe( campaignName );
        expect( underTest.searchedCampaignNames[index].campaignNames ).toEqual( campaignDetails );
    } );

    it( 'Method loadCampaigns SHOULD not set data WHEN getCampaigns method thorws an exception', () => {
        // given
        const index = 0;
        const inputConditions: string[] = [ 'condition1', 'condition2' ];
        const campaignName: string = 'campaign name';

        underTest.inputConditions = inputConditions;
        underTest.isLoading = true;
        underTest.searchedCampaignNames = createCampaignNames();
        underTest.selectedCountryCode = countryCode;

        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( throwError( errorResponse ) );

        // when
        underTest.loadCampaigns( campaignName, index );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.inputConditions ).toEqual( inputConditions );
        expect( underTest.searchedCampaignNames[index].campaignNames[0].name ).toBe( campaignName1 );
        expect( underTest.searchedCampaignNames[index].campaignNames[0].value ).toBe( campaignId1 );
    } );

    it( 'Method upsertFeaturedCampaign SHOULD upsert featured campains and call moveDetailPage method and set correct data WHEN upsert is success', () => {
        // given
        underTest.selectedCampaignNames = createCampaignNames();
        underTest.selectedCountryCode = countryCode;
        underTest.isLoading = true;
        underTest.isUpsert = true;

        spyOn( mockCampaignService, 'upsertFeaturedCampaigns' ).and.returnValue( of( true ) );
        spyOn( underTest, 'moveDetailPage' ).and.stub();

        // when
        underTest.upsertFeaturedCampaign();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isUpsert ).toBeTruthy();
        expect( mockCampaignService.upsertFeaturedCampaigns ).toHaveBeenCalledWith( campaignIds, countryCode );
        expect( underTest.moveDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method upsertFeaturedCampaign SHOULD upsert not call moveDetailPage method and set correct data WHEN upsert is not success', () => {
        // given
        underTest.selectedCampaignNames = createCampaignNames();
        underTest.selectedCountryCode = countryCode;
        underTest.isLoading = true;
        underTest.isUpsert = true;

        spyOn( mockCampaignService, 'upsertFeaturedCampaigns' ).and.returnValue( of( false ) );
        spyOn( underTest, 'moveDetailPage' ).and.stub();

        // when
        underTest.upsertFeaturedCampaign();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isUpsert ).toBeFalsy();
        expect( mockCampaignService.upsertFeaturedCampaigns ).toHaveBeenCalledWith( campaignIds, countryCode );
        expect( underTest.moveDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method upsertFeaturedCampaign SHOULD upsert not call moveDetailPage method and set correct data WHEN upsert method throws an exception', () => {
        // given
        underTest.selectedCampaignNames = createCampaignNames();
        underTest.selectedCountryCode = countryCode;
        underTest.isLoading = true;
        underTest.isUpsert = true;

        spyOn( mockCampaignService, 'upsertFeaturedCampaigns' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'moveDetailPage' ).and.stub();

        // when
        underTest.upsertFeaturedCampaign();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isUpsert ).toBeFalsy();
        expect( mockCampaignService.upsertFeaturedCampaigns ).toHaveBeenCalledWith( campaignIds, countryCode );
        expect( underTest.moveDetailPage ).not.toHaveBeenCalled();
    } );

    function createCampaignNames():any {
        const item1: Item = new Item( campaignName1, campaignId1 );
        const item2: Item = new Item( campaignName2, campaignId2 );
        const item3: Item = new Item( campaignName3, campaignId3 );
        const item4: Item = new Item( campaignName4, campaignId4 );
        const item5: Item = new Item( campaignName5, campaignId5 );
    
        const selectedCampaignNames1: Item[] = [ item1 ];
        const selectedCampaignNames2: Item[] = [ item2 ];
        const selectedCampaignNames3: Item[] = [ item3 ];
        const selectedCampaignNames4: Item[] = [ item4 ];
        const selectedCampaignNames5: Item[] = [ item5 ];
        const selectedCampaignNames6: Item[] = [];
    
        const selectedCampaignNames: any = {
                0: { 'campaignNames': selectedCampaignNames1 },
                1: { 'campaignNames': selectedCampaignNames2 },
                2: { 'campaignNames': selectedCampaignNames3 },
                3: { 'campaignNames': selectedCampaignNames4 },
                4: { 'campaignNames': selectedCampaignNames5 },
                5: { 'campaignNames': selectedCampaignNames6 }
        };

        return selectedCampaignNames;
    }
});
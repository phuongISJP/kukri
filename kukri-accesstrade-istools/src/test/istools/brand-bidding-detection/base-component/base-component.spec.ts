import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import {
    CampaignService,
    PermissionService,
    BrandBiddingSettingsDetails
} from '../../../../app';
import { BaseComponent } from 'src/app/istools/brand-bidding-detection/base-component';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }

    getBrandBiddingDetectionSettingDetail( campaignId: number ): Observable<BrandBiddingSettingsDetails> {
        return null;
    }

    upsertBrandBiddingDetectionSettingDetail( campaignId: number, keywords: string[], detectionStatus : string): Observable<any> {
        return null;
    }
};

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
};

class MockRouter {
    navigate(): void { }
}

class MockActivatedRoute {
    params: Observable<Params> = null;
}

describe( 'BaseComponent Test', () => {
    let underTest: BaseComponent;
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    let mockActivatedParameter: ActivatedRoute;
    let mockCampaignParameter: CampaignService;
    let mockPermissionParameter: PermissionService;
    let mockRouterParameter: Router;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, CampaignService, PermissionService, Router],
        ( activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            permissionService: PermissionService,
            router: Router
        ) => {
            mockActivatedParameter = activatedRoute;
            mockCampaignParameter = campaignService;
            mockPermissionParameter = permissionService;
            mockRouterParameter = router;
            underTest = new BaseComponent( activatedRoute, campaignService,
                    permissionService, router );
        }) );

    it( 'Method constructor SHOULD call hasPermission function WHEN called ', () => {
        // given
        spyOn( mockPermissionParameter, 'hasPermission' ).and.returnValue( of( true ) );

        // when
        underTest = new BaseComponent( mockActivatedParameter, mockCampaignParameter,
            mockPermissionParameter, mockRouterParameter );

        // then
        expect( mockPermissionParameter.hasPermission ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name is found and isNew flag is false', () => {
        // given
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = false;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( 'campaignName' ) );
        spyOn( underTest, 'setKeywordDetails' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setKeywordDetails ).toHaveBeenCalled();
    });

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number but getting campaign by id get error ', () => {
        // given
        const expectedErrorMessage = ` Please try again. <br><br>{"errorMessage": "A request has been sent to but has failed"}`
        const errorResponse = createErrorResponse( "A request has been sent to but has failed" );
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'setKeywordDetails' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.errorMessage ).toBe( expectedErrorMessage );
    });

    it( 'Method setKeywordDetails SHOULD set correct data to BrandBiddingSettingsDetails WHEN API call is successful', () => {
        // given
        const expectedBrandBiddingSettingDetails = initBrandBiddingSetting();
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( of( expectedBrandBiddingSettingDetails ) );
        spyOn( underTest, 'handleError' );

        // when
        underTest.setKeywordDetails();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.brandBiddingSettingsDetails ).toEqual( expectedBrandBiddingSettingDetails );
        expect( underTest.handleError ).not.toHaveBeenCalled();
    });

    it( 'Method setKeywordDetails SHOULD set call handleError method WHEN error occurs ', () => {
        // given
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'handleError' ).and.returnValue( of( 'error' ) );

        // when
        underTest.setKeywordDetails();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.handleError ).toHaveBeenCalled();
    });

    it( 'Method submitBrandBiddingKeywords SHOULD set correct function WHEN called', () => {
        // given
        underTest.campaignId = 12;
        let keywords: string[] = ['nike', 'adidas'];
        let detectionStatus: string = "true";

        underTest.brandBiddingSettingsDetails =
            new BrandBiddingSettingsDetails( underTest.campaignId, keywords, detectionStatus );
        spyOn( mockCampaignService, 'upsertBrandBiddingDetectionSettingDetail' ).and.returnValue( of( true ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.submitBrandBiddingKeywords();

        // then
        expect( mockCampaignService.upsertBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith(
                underTest.campaignId, underTest.brandBiddingSettingsDetails.keywords,
                underTest.brandBiddingSettingsDetails.detectionStatus );
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
    });

    it( 'Method addKeyword SHOULD set correct keywords WHEN called', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true' );
        underTest.inputKeyword = 'puma';

        // when
        underTest.addKeyword();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( ['nike', 'adidas', 'puma'] );
    });

    it( 'Method isValid SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false' );

        // when
        underTest.isValid();

        // then
        expect( underTest.isValid ).toBeTruthy();
    });

    it( 'Method isValid SHOULD return true WHEN detectionStatus is disabled ', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'false' );

        // when
        underTest.isValid();

        // then
        expect( underTest.isValid ).toBeTruthy();
    });

    it( 'Method isValid SHOULD return true WHEN detectionStatus is enabled AND length of keyword is greater than zero', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true' );

        // when
        underTest.isValid();

        // then
        expect( underTest.isValid ).toBeTruthy();
    });

    function initBrandBiddingSetting(): BrandBiddingSettingsDetails {
        const expectedBrandBiddingSettingDetails = new BrandBiddingSettingsDetails( 12, ['nike', 'adidas'], 'true' );
        return expectedBrandBiddingSettingDetails;
    }

    function createErrorResponse( errorMessage: string ): Response {
        return new Response( new ResponseOptions( { body: `{"errorMessage": "${errorMessage}"}` }) )
    }
});
import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import { HttpErrorResponse } from "@angular/common/http";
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

    const prefixErrorMessage: string = 'Failed to show the brand bidding settings. Please try again. ';
    const submitErrorMessage: string = 'Failed to submit the brand bidding settings. Please try again.';
    const expectedErrorMessage: string = ' "Error message"';
    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );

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

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method and set isPermissibleToEdit to true WHEN staff has permission', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( true );
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method and set isPermissibleToEdit to false WHEN staff does not have permission and isDetailPage is true', () => {
        // given
        underTest.isDetailPage = true;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call moveToDetailPage method and set isPermissibleToEdit to false WHEN staff does not have permission and isDetailPage is false', () => {
        // given
        underTest.isDetailPage = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN hasPermission method throws an exception', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToDetailPage').and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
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
        const urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'setKeywordDetails' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign Name not found ' + '<br><br>' + expectedErrorMessage );
    });

    it( 'Method setKeywordDetails SHOULD set correct data to BrandBiddingSettingsDetails WHEN API call is successful and there is no error', () => {
        // given
        const expectedBrandBiddingSettingDetails = initBrandBiddingSetting();
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( of( expectedBrandBiddingSettingDetails ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.setKeywordDetails();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.brandBiddingSettingsDetails ).toEqual( expectedBrandBiddingSettingDetails );
        expect( underTest.handleError ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method setKeywordDetails SHOULD call handleError WHEN error occurs and isPermissibleToEdit is false', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.setKeywordDetails();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.isLoading ).toBe( false );
    });

    it( 'Method setKeywordDetails SHOULD not call handleError WHEN error occurs and isPermissibleToEdit is true', () => {
        // given
        underTest.isPermissibleToEdit = true;
        spyOn( mockCampaignService, 'getBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.setKeywordDetails();

        // then
        expect( mockCampaignService.getBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith( underTest.campaignId );
        expect( underTest.handleError ).not.toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.isLoading ).toBe( false );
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
                Boolean(JSON.parse(underTest.brandBiddingSettingsDetails.detectionStatus )));
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
    });

    it( 'Method submitBrandBiddingKeywords SHOULD call handleError method WHEN error occurs', () => {
        // given
        underTest.campaignId = 12;
        let keywords: string[] = ['nike', 'adidas'];
        let detectionStatus: string = "true";

        underTest.brandBiddingSettingsDetails =
            new BrandBiddingSettingsDetails( underTest.campaignId, keywords, detectionStatus );
        spyOn( mockCampaignService, 'upsertBrandBiddingDetectionSettingDetail' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.submitBrandBiddingKeywords();

        // then
        expect( mockCampaignService.upsertBrandBiddingDetectionSettingDetail ).toHaveBeenCalledWith(
            underTest.campaignId, underTest.brandBiddingSettingsDetails.keywords,
            Boolean( JSON.parse( underTest.brandBiddingSettingsDetails.detectionStatus ) ) );
        expect( underTest.handleError ).toHaveBeenCalledWith( submitErrorMessage + ' <br><br>' + expectedErrorMessage );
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

    it( 'Method addKeyword SHOULD set correct keywords WHEN given keyword has comma and newline', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 0, [], 'true' );
        underTest.inputKeyword = 'nike, adidas \n puma';

        // when
        underTest.addKeyword();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( ['nike', 'adidas', 'puma'] );
    });

    it( 'Method removeKeywords SHOULD remove all keywords WHEN called', () => {
        // given
        underTest.brandBiddingSettingsDetails = new BrandBiddingSettingsDetails( 0, ['nike', 'adidas', 'puma'], 'true' );

        // when
        underTest.removeKeywords();

        // then
        expect( underTest.brandBiddingSettingsDetails.keywords ).toEqual( [] );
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
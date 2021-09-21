import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from "rxjs";
import { SettingBaseComponent } from "../../../../../../app/istools/integration/influencers/settings/base-component";
import { SettingsDetails } from "../../../../../../app/shared/models/";
import {
    CampaignService,
    CreativeService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../../app/shared/services/";

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getInfluencersIntegrationSetting( campaignId: number  ) : Observable<SettingsDetails> {
        return null;
    }

    updateInfluencersIntegrationSetting( campaignId: number, brandName: string, state: number ) : Observable<any> {
        return null;
    }
}

class MockCreativeService {
    getEnabledProductFeedCreativeId( campaignId: number ) : Observable<number> {
        return null;
    }
}

class MockPermissionService {
    hasPermission() : Observable<any> {
        return of( null );
    }
}

class MockProductFeedSynchronizationService {
}

class MockRouter {
}

describe( 'Component: SettingBaseComponent test', () => {
    let underTest: SettingBaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();
    const mockProductFeedSynchronizationService = new MockProductFeedSynchronizationService();

    const campaignId : number = 123;
    const error : string = 'error';
    const campaignName : string = 'canpaignName';
    const settingsDetails : SettingsDetails = new SettingsDetails( campaignName, '1', 'brandName', 'callToActionButtonName' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
                { provide: ProductFeedSynchronizationService, useValue: mockProductFeedSynchronizationService }
            ]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute, CampaignService, CreativeService, PermissionService, Router, ProductFeedSynchronizationService ],
        (
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            creativeService: CreativeService,
            permissionService: PermissionService,
            router: Router,
            productFeedSynchronizationService: ProductFeedSynchronizationService) => {
                underTest = new SettingBaseComponent( activatedRoute, campaignService, creativeService, permissionService, router, productFeedSynchronizationService );
            }
    ) );

    it( 'Method loadCampaignParameter SHOULD set correct value WHEN called', () => {
        // given
        const urlParameters = { 'campaignId': campaignId };
        mockActivatedRoute.params = of( urlParameters );

        // when
        underTest.loadCampaignParameter();

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.doesCampaignExist ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
    } );

    it( 'Method loadSettings SHOULD set campaign name and setting details WHEN setting details is found', () => {
        // given
        spyOn( mockCampaignService, 'getInfluencersIntegrationSetting' ).and.returnValue( of( settingsDetails ) );

        // when
        underTest.loadSettings( campaignId );

        // then
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.settingDetails ).toBe( settingsDetails );
    } );

    it( 'Method loadSettings SHOULD call handleError method WHEN error occurred', () => {
        // given
        spyOn( mockCampaignService, 'getInfluencersIntegrationSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadSettings( campaignId );

        // then
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method loadCampaignProductFeedCrativeId SHOULD set creative ID WHEN creative ID is not zero', () => {
        // given
        const creativeId : number = 1234;
        spyOn( mockCreativeService, 'getEnabledProductFeedCreativeId' ).and.returnValue( of( creativeId ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignProductFeedCrativeId( campaignId );

        // then
        expect( underTest.productfeedCreativeId ).toBe( creativeId );
        expect( underTest.handleError ).not.toHaveBeenCalledWith( error );
    } );

    it( 'Method loadCampaignProductFeedCrativeId SHOULD call handleError method WHEN creative ID is zero', () => {
        // given
        const creativeId : number = 0;
        spyOn( mockCreativeService, 'getEnabledProductFeedCreativeId' ).and.returnValue( of( creativeId ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignProductFeedCrativeId( campaignId );

        // then
        expect( underTest.productfeedCreativeId ).toBe( creativeId );
        expect( underTest.handleError ).toHaveBeenCalledWith( null, 'Please prepare and enable the product feed first before integrating the campaign with ACCESSTRADE influencers.' );
    } );

    it( 'Method loadCampaignProductFeedCrativeId SHOULD call handleError method WHEN error occurred', () => {
        // given
        spyOn( mockCreativeService, 'getEnabledProductFeedCreativeId' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignProductFeedCrativeId( campaignId );

        // then
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method updateSetting SHOULD set false to isLoading and call moveToDetailPage method WHEN update is successful', () => {
        // given
        underTest.campaignId = campaignId;
        underTest.settingDetails = settingsDetails;
        const updateCount : number = 1;
        spyOn( mockCampaignService, 'updateInfluencersIntegrationSetting' ).and.returnValue( of( updateCount ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( underTest, 'synchronizeProductFeed' ).and.stub();

        // when
        underTest.updateSetting();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
        expect( underTest.synchronizeProductFeed ).toHaveBeenCalled();
    } );

    it( 'Method updateSetting SHOULD call handleError method WHEN error occurred', () => {
        // given
        underTest.campaignId = campaignId;
        underTest.settingDetails = settingsDetails;
        const updateCount : number = 1;
        spyOn( mockCampaignService, 'updateInfluencersIntegrationSetting' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.updateSetting();

        // then
        expect( underTest.isLoading ).toBe( true );
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method handleError SHOULD set given error message and set false to isLoading method WHEN error is null', () => {
        // given
        const errorMessage = 'errorMessage';
        const error: any = null;

        // when
        underTest.handleError( error, errorMessage );

        // then
        expect( underTest.errorMessage ).toBe( 'errorMessage Please try again.' );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method handleError SHOULD set error message in error and set false to isLoading method WHEN error is not null', () => {
        // given
        const error: any = { message : 'error message' };

        // when
        underTest.handleError( error );

        // then
        expect( underTest.errorMessage ).toBe( ' Please try again. <br><br>error message' );
        expect( underTest.isLoading ).toBe( false );
    } );
} );
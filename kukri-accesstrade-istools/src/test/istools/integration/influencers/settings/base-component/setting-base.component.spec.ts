import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from "rxjs";
import { SettingBaseComponent } from "../../../../../../app/istools/integration/influencers/settings/base-component";
import { SettingsDetails } from "../../../../../../app/shared/models/";
import {
    CampaignService,
    CreativeService,
    PermissionService
} from "../../../../../../app/shared/services/";

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName( campaignId: number ) : Observable<string> {
        return null;
    }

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

class MockRouter {
}

describe( 'Component: SettingBaseComponent test', () => {
    let underTest: SettingBaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockCreativeService = new MockCreativeService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    const campaignId : number = 123;
    const error = 'error';
    const settingsDetails : SettingsDetails = new SettingsDetails( '1', 'brandName' );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute, CampaignService, CreativeService, PermissionService, Router ],
        (
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            creativeService: CreativeService,
            permissionService: PermissionService,
            router: Router) => {
                underTest = new SettingBaseComponent( activatedRoute, campaignService, creativeService, permissionService, router );
            }
    ) );

    it( 'Method loadCampaignParameter SHOULD set correct values WHEN url parameter has campaign ID is a number', () => {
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

    it( 'Method loadCampaignDetails SHOULD set correct campaign name WHEN campaign name is found', () => {
        // given
        const campaignName : string = 'campaignName';
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( campaignName ) );
        

        // when
        underTest.loadCampaignDetails( campaignId );

        // then
        expect( underTest.campaignName ).toBe( campaignName );
    } );

    it( 'Method loadCampaignDetails SHOULD call handleError method WHEN error occurred', () => {
        // given
        const campaignName : string = '';
        underTest.campaignName = campaignName;
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignDetails( campaignId );

        // then
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.handleError ).toHaveBeenCalledWith( error );
    } );

    it( 'Method loadSettings SHOULD set correct setting details WHEN setting details is found', () => {
        // given
        spyOn( mockCampaignService, 'getInfluencersIntegrationSetting' ).and.returnValue( of( settingsDetails ) );

        // when
        underTest.loadSettings( campaignId );

        // then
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

    it( 'Method loadCampaignProductFeedCrativeId SHOULD do nothing WHEN creative ID is not zero', () => {
        // given
        const creativeId : number = 1234;
        spyOn( mockCreativeService, 'getEnabledProductFeedCreativeId' ).and.returnValue( of( creativeId ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignProductFeedCrativeId( campaignId );

        // then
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

        // when
        underTest.updateSetting();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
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
        const error: any = { message : 'errorMessage' };

        // when
        underTest.handleError( error );

        // then
        expect( underTest.errorMessage ).toBe( ' Please try again. <br><br>errorMessage' );
        expect( underTest.isLoading ).toBe( false );
    } );
} );
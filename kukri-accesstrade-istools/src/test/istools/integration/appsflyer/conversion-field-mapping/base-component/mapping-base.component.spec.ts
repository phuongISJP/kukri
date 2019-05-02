import { inject, TestBed } from '@angular/core/testing';
import { Observable } from "rxjs/Observable";
import { ActivatedRoute } from "@angular/router";
import { MappingBaseComponent } from "../../../../../../app/istools/";
import {
    CampaignService,
    FieldMappingService,
    PermissionService
} from "../../../../../../app/shared/services/";
import { FieldMappingSettingItem } from "../../../../../../app/shared/models/integration/";

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName() {

    }
}

class MockFieldMappingService {
    getFieldMappingSetting() {

    }

    getFieldMappingSettingDefault() {

    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return Observable.of( null );
    }
}

describe( 'Component: MappingBaseComponent test', () => {

    let underTest: MappingBaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();
    let mockActivatedParameter: ActivatedRoute;
    let mockCampaignParameter: CampaignService;
    let mockFieldMappingParameter: FieldMappingService;
    let mockPermissionParameter: PermissionService;


    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService }
            ]
        } )
    } );

    beforeEach( inject( [ ActivatedRoute, CampaignService, FieldMappingService, PermissionService ],
        ( activatedRoute: ActivatedRoute,
          campaignService: CampaignService,
          fieldMappingService: FieldMappingService,
          permissionService: PermissionService ) => {

            mockActivatedParameter = activatedRoute;
            mockCampaignParameter = campaignService;
            mockFieldMappingParameter = fieldMappingService;
            mockPermissionParameter = permissionService;
            underTest = new MappingBaseComponent( activatedRoute, campaignService, fieldMappingService, permissionService )
        }
    ) );

    it( 'Method constructor SHOULD call hasPermission WHEN called ', () => {
        // given
        spyOn( mockPermissionParameter, 'hasPermission' ).and.returnValue( Observable.of( true ) );

        // when
        underTest = new MappingBaseComponent( mockActivatedParameter, mockCampaignParameter, mockFieldMappingParameter, mockPermissionParameter );

        // then
        expect( mockPermissionParameter.hasPermission ).toHaveBeenCalled();
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter is empty', () => {
        // given
        let urlParams = {};
        mockActivatedParameter.params = Observable.of( urlParams );

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isCampaignExistence ).toBe( false );
        expect( underTest.errorMessage ).toBe( 'Campaign id is not valid!' );
        expect( underTest.fieldMappingItems.length ).toBe( 0 );
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is not a number', () => {
        // given
        let urlParams = { 'campaignId': 'ab123' };
        mockActivatedParameter.params = Observable.of( urlParams );

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isCampaignExistence ).toBe( false );
        expect( underTest.errorMessage ).toBe( 'Campaign id is not valid!' );
        expect( underTest.fieldMappingItems.length ).toBe( 0 );
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number but campaign name is not found', () => {
        // given
        let urlParams = { 'campaignId': 123 };
        mockActivatedParameter.params = Observable.of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( Observable.of( '' ) );

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isCampaignExistence ).toBe( false );
        expect( underTest.errorMessage ).toBe( 'Campaign does not exist!' );
        expect( underTest.fieldMappingItems.length ).toBe( 0 );
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name is found and new flag is true', () => {
        // given
        let urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = Observable.of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( Observable.of( 'campaignName' ) );
        spyOn( underTest, 'setFieldMappingItemsDefault' ).and.stub();
        spyOn( underTest, 'setFieldMappingItems' ).and.stub();

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isCampaignExistence ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setFieldMappingItemsDefault ).toHaveBeenCalled();
        expect( underTest.setFieldMappingItems ).not.toHaveBeenCalled();
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name is found and new flag is false', () => {
        // given
        let urlParams = { 'campaignId': 123 };
        underTest.isNew = false;
        mockActivatedParameter.params = Observable.of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( Observable.of( 'campaignName' ) );
        spyOn( underTest, 'setFieldMappingItemsDefault' ).and.stub();
        spyOn( underTest, 'setFieldMappingItems' ).and.stub();

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isCampaignExistence ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setFieldMappingItems ).toHaveBeenCalled();
        expect( underTest.setFieldMappingItemsDefault ).not.toHaveBeenCalled();
    } );

    it( 'Method setCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number but getting campaign by id get error ', () => {
        // given
        let urlParams = { 'campaignId': 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = Observable.of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( Observable.throw( new Error( "Unknown Error" ) ) );
        spyOn( underTest, 'setFieldMappingItemsDefault' ).and.stub();
        spyOn( underTest, 'setFieldMappingItems' ).and.stub();

        // when
        underTest.setCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.errorMessage ).toBe( 'Error from server: Error: Unknown Error' );
    } );

    it( 'Method setFieldMappingItems SHOULD set correct field mapping items WHEN field mapping setting items found', () => {
        // given
        underTest.campaignId = 123;
        let fieldMappingItems: FieldMappingSettingItem[] = [ {
            'conversionField': 'conversionField',
            'fieldName': 'fieldName',
            'splitValues': false,
            'separator': 's',
            'targetIndex': 1
        } ];
        spyOn( mockFieldMappingService, 'getFieldMappingSetting' ).and.returnValue( Observable.of( fieldMappingItems ) );

        // when
        underTest.setFieldMappingItems();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.fieldMappingItems ).toBe( fieldMappingItems );
    } );

    it( 'Method setFieldMappingItems SHOULD set correct field mapping items WHEN error occurred', () => {
        // given
        underTest.campaignId = 123;
        spyOn( mockFieldMappingService, 'getFieldMappingSetting' ).and.returnValue( Observable.throw( new Error( "Unknown Error" ) ) );

        // when
        underTest.setFieldMappingItems();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.errorMessage ).toBe( 'Error from server: Error: Unknown Error' );
    } );

    it( 'Method setFieldMappingItemsDefault SHOULD set correct field mapping items WHEN field mapping setting items found', () => {
        // given
        underTest.campaignId = 123;
        let fieldMappingItems: FieldMappingSettingItem[] = [ {
            'conversionField': 'conversionField',
            'fieldName': 'fieldName',
            'splitValues': false,
            'separator': 's',
            'targetIndex': 1
        } ];
        spyOn( mockFieldMappingService, 'getFieldMappingSettingDefault' ).and.returnValue( Observable.of( fieldMappingItems ) );

        // when
        underTest.setFieldMappingItemsDefault();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.fieldMappingItems ).toBe( fieldMappingItems );
    } );

    it( 'Method setFieldMappingItemsDefault SHOULD set correct field mapping items WHEN error occurred', () => {
        // given
        underTest.campaignId = 123;
        spyOn( mockFieldMappingService, 'getFieldMappingSettingDefault' ).and.returnValue( Observable.throw( new Error( "Unknown Error" ) ) );

        // when
        underTest.setFieldMappingItemsDefault();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.errorMessage ).toBe( 'Error from server: Error: Unknown Error' );
    } );

} );

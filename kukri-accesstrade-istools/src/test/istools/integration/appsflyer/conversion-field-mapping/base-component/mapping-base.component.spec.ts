import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { MappingBaseComponent } from '../../../../../../app';
import {
    CampaignConversionBranchCodeMapping,
    defaultFieldMapping,
    CampaignConversionFieldMappings,
    CampaignConversionFieldMappingItem
} from '../../../../../../app';
import {
    AlertService,
    CampaignService,
    FieldMappingService,
    PermissionService
} from '../../../../../../app';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCampaignService {
    getCampaignName(): Observable<any> {
        return of( null );
    }
}

class MockFieldMappingService {
    getFieldMappings(): Observable<any> {
        return of( null );
    }

    upsert(): Observable<any> {
        return of( null );
    }

    getBranchCodeMapping(): Observable<any> {
        return of( null );
    }

    upsertBranchCodeMapping(): Observable<any> {
        return of( null );
    }

    deleteBranchCodeMapping(): Observable<any> {
        return of( null );
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return of( null );
    }
}

class MockFieldMappingSetting {
    constructor() {
    }
}

class MockRouter {
}

class MockAlertService {
    showSuccess( msg: string ): void {
    }
    showError( msg: string ): void {
    }
}

describe( 'Component: MappingBaseComponent test', () => {

    let underTest: MappingBaseComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockFieldMappingService = new MockFieldMappingService();
    const mockPermissionService = new MockPermissionService();
    const mockFieldMappingSetting = new MockFieldMappingSetting();
    const mockRouter = new MockRouter();
    const mockAlertService = new MockAlertService();
    let mockActivatedParameter: ActivatedRoute;
    let mockCampaignParameter: CampaignService;
    let mockFieldMappingParameter: FieldMappingService;
    let mockPermissionParameter: PermissionService;
    let mockRouterParameter: Router;
    let mockAlertServiceParameter: AlertService;


    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: FieldMappingService, useValue: mockFieldMappingService },
                { provide: PermissionService, useValue: mockPermissionService },
                {
                    provide: CampaignConversionFieldMappings,
                    useValue: mockFieldMappingSetting
                },
                { provide: Router, useValue: mockRouter },
                { provide: AlertService, useValue: mockAlertService }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, CampaignService, FieldMappingService, PermissionService, Router, AlertService],
        ( activatedRoute: ActivatedRoute,
          campaignService: CampaignService,
          fieldMappingService: FieldMappingService,
          permissionService: PermissionService,
          router: Router,
          alertService: AlertService ) => {

            mockActivatedParameter = activatedRoute;
            mockCampaignParameter = campaignService;
            mockFieldMappingParameter = fieldMappingService;
            mockPermissionParameter = permissionService;
            mockPermissionParameter = permissionService;
            mockRouterParameter = router;
            mockAlertServiceParameter = alertService;
            underTest = new MappingBaseComponent( activatedRoute, campaignService, fieldMappingService, permissionService, router, alertService );
        }
    ) );

    it( 'Method constructor SHOULD call hasPermission WHEN called ', () => {
        // given
        spyOn( mockPermissionParameter, 'hasPermission' ).and.returnValue( of( true ) );

        // when
        underTest = new MappingBaseComponent(
            mockActivatedParameter,
            mockCampaignParameter,
            mockFieldMappingParameter,
            mockPermissionParameter,
            mockRouterParameter,
            mockAlertServiceParameter );

        // then
        expect( mockPermissionParameter.hasPermission ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name is found and new flag is true', () => {
        // given
        const urlParams = { campaignId: 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( 'campaignName' ) );
        spyOn( underTest, 'setFieldMappingItems' ).and.stub();
        spyOn( underTest, 'setBranchCodeMapping' ).and.stub();
        spyOn( underTest, 'getDefaultFieldMapping' ).and.returnValue( defaultFieldMapping );

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.doesCampaignExist ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.fieldMappingItems ).toEqual( defaultFieldMapping );
        expect( underTest.setFieldMappingItems ).not.toHaveBeenCalled();
        expect( underTest.setBranchCodeMapping ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number and campaign name is found and new flag is false', () => {
        // given
        const urlParams = { campaignId: 123 };
        underTest.isNew = false;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( 'campaignName' ) );
        spyOn( underTest, 'setFieldMappingItems' ).and.stub();
        spyOn( underTest, 'setBranchCodeMapping' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.doesCampaignExist ).toBe( true );
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( 123 );
        expect( underTest.setFieldMappingItems ).toHaveBeenCalled();
        expect( underTest.setBranchCodeMapping ).toHaveBeenCalled();
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has campaign id is a number but getting campaign by id get error ', () => {
        // given

        const errorMessageFromServer = `Please try again. <br><br>{"errorMessage": "A request has been sent to but has failed"}`;
        const expectedErrorMessage = ` Please try again. <br><br>${errorMessageFromServer}`;
        const errorResponse = new Error();
        errorResponse['text'] = () => errorMessageFromServer;
        const urlParams = { campaignId: 123 };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( errorResponse ) );
        const setFieldMappingItemsSpy = spyOn( underTest, 'setFieldMappingItems' ).and.stub();
        const setBranchCodeMappingSpy = spyOn( underTest, 'setBranchCodeMapping' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.errorMessage ).toBe( expectedErrorMessage );
        expect(setFieldMappingItemsSpy).not.toHaveBeenCalled();
        expect(setBranchCodeMappingSpy).not.toHaveBeenCalled();
    } );

    it( 'Method setFieldMappingItems SHOULD set correct field mapping items WHEN field mapping setting items found', () => {
        // given
        underTest.campaignId = 123;
        const fieldMappingItems: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.returnValue( of( fieldMappingItems ) );

        // when
        underTest.setFieldMappingItems();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.fieldMappingItems ).toBe( fieldMappingItems );
    } );

    it( 'Method setFieldMappingItems SHOULD set field mapping to be null WHEN error occurred', () => {
        // given
        underTest.campaignId = 123;
        spyOn( mockFieldMappingService, 'getFieldMappings' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.setFieldMappingItems();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.fieldMappingItems ).toBe( null );
    } );

    it( 'Method setBranchCodeMapping SHOULD set correct branch code mapping WHEN branch code setting is found', () => {
        // given
        underTest.campaignId = 123;
        const branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( branchCodeMapping ) );

        // when
        underTest.setBranchCodeMapping();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.branchCodeMapping ).toBe( branchCodeMapping );
    } );

    it( 'Method setBranchCodeMapping SHOULD set empty branch code mapping WHEN branch code setting is not found', () => {
        // given
        underTest.campaignId = 123;
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( null ) );

        // when
        underTest.setBranchCodeMapping();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.branchCodeMapping.targetIndex ).toBe( null );
        expect( underTest.branchCodeMapping.length ).toBe( null );
    } );

    it( 'Method setBranchCodeMapping SHOULD set empty branch code mapping WHEN error occurred', () => {
        // given
        underTest.campaignId = 123;
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( throwError( 'error' ) );

        // when
        underTest.setBranchCodeMapping();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.branchCodeMapping.targetIndex ).toBe( null );
        expect( underTest.branchCodeMapping.length ).toBe( null );
    } );

    it( 'Method resetInvalidValues SHOULD work correctly WHEN called', () => {
        // given
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        setting.productCategoryId = new CampaignConversionFieldMappingItem( 'productCategoryId', true, '|', 0 );
        setting.productId = new CampaignConversionFieldMappingItem( 'productId', false, '+', 10 );
        setting.salesAmount = new CampaignConversionFieldMappingItem( '', true, '+', 10 );

        // when
        underTest.resetInvalidValues( setting );

        // then
        assertFieldMappingSetting( setting.productCategoryId, 'productCategoryId', true, '|', 0 );
        assertFieldMappingSetting( setting.productId, 'productId', false, null, null );
        assertFieldMappingSetting( setting.salesAmount, null, false, null, null );
    } );

    it( 'Method submitFieldMapping SHOULD move to detail page WHEN no error occurred', () => {
        // given
        underTest.fieldMappingItems = new CampaignConversionFieldMappings();
        spyOn( underTest, 'resetInvalidValues' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( mockFieldMappingService, 'upsert' ).and.returnValue( of( null ) );
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' ).and.stub();

        // when
        underTest.submitFieldMapping();

        // then
        expect( underTest.resetInvalidValues ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.moveToDetailPage ).toHaveBeenCalled();
        expect( mockFieldMappingService.upsertBranchCodeMapping )
            .not.toHaveBeenCalled();
    } );

    it( 'Method submitFieldMapping SHOULD handle error WHEN an error occurred', () => {
        // given
        underTest.fieldMappingItems = new CampaignConversionFieldMappings();
        spyOn( underTest, 'resetInvalidValues' ).and.stub();
        spyOn( mockFieldMappingService, 'upsert' ).and.returnValue( throwError( 'error' ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.submitFieldMapping();

        // then
        expect( underTest.resetInvalidValues ).toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalled();
    } );

    it( 'Method submitBranchCodeMapping SHOULD upsert branch code mapping WHEN branch code mapping has index and length', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' )
            .and.returnValue( of( null ) );
        spyOn( mockAlertService, 'showSuccess' ).and.stub();

        // when
        underTest.submitBranchCodeMapping();

        // then
        expect( mockFieldMappingService.upsertBranchCodeMapping )
            .toHaveBeenCalledWith( 123, underTest.branchCodeMapping );
        expect( underTest.isLoading ).toBe( false );
        expect( mockAlertService.showSuccess ).toHaveBeenCalledWith(
            'Branch code settings saved successfully' );
    } );

    it( 'Method submitBranchCodeMapping SHOULD not call API WHEN branch code mapping is invalid', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, null );
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' ).and.stub();

        // when
        underTest.submitBranchCodeMapping();

        // then
        expect( mockFieldMappingService.upsertBranchCodeMapping )
            .not.toHaveBeenCalled();
    } );

    it( 'Method submitBranchCodeMapping SHOULD not call API WHEN branch code mapping is empty', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping();
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' ).and.stub();

        // when
        underTest.submitBranchCodeMapping();

        // then
        expect( mockFieldMappingService.upsertBranchCodeMapping )
            .not.toHaveBeenCalled();
    } );

    it( 'Method submitBranchCodeMapping SHOULD not call API WHEN branch code mapping is zero index and zero length', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 0, 0 );
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' ).and.stub();

        // when
        underTest.submitBranchCodeMapping();

        // then
        expect( mockFieldMappingService.upsertBranchCodeMapping )
            .not.toHaveBeenCalled();
    } );

    it( 'Method submitBranchCodeMapping SHOULD handle error WHEN upsert branch code mapping failed', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        spyOn( mockFieldMappingService, 'upsertBranchCodeMapping' )
            .and.returnValue( throwError( 'error' ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.submitBranchCodeMapping();

        // then
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( mockAlertService.showError ).toHaveBeenCalledWith(
            'Failed to save branch code settings. Please try again.' );
    } );

    it( 'Method deleteBranchCodeMapping SHOULD delete branch code mapping and reset state WHEN called', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        spyOn( mockFieldMappingService, 'deleteBranchCodeMapping' )
            .and.returnValue( of( null ) );
        spyOn( mockAlertService, 'showSuccess' ).and.stub();

        // when
        underTest.deleteBranchCodeMapping();

        // then
        expect( mockFieldMappingService.deleteBranchCodeMapping )
            .toHaveBeenCalledWith( 123 );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.branchCodeMapping.targetIndex ).toBe( null );
        expect( underTest.branchCodeMapping.length ).toBe( null );
        expect( mockAlertService.showSuccess ).toHaveBeenCalledWith(
            'Branch code settings removed successfully' );
    } );

    it( 'Method deleteBranchCodeMapping SHOULD handle error WHEN delete branch code mapping failed', () => {
        // given
        underTest.campaignId = 123;
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        spyOn( mockFieldMappingService, 'deleteBranchCodeMapping' )
            .and.returnValue( throwError( 'error' ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.deleteBranchCodeMapping();

        // then
        expect( underTest.handleError ).toHaveBeenCalled();
        expect( mockAlertService.showError ).toHaveBeenCalledWith(
            'Failed to remove branch code settings. Please try again.' );
    } );

    it( 'Method areFieldMappingItemsInvalid SHOULD set isFieldMappingItemsValid to false WHEN fieldMappingItem is valid', () => {
        // given
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        setting.transactionId = new CampaignConversionFieldMappingItem( 'transactionId', true, '#', 1 );
        setting.transactionDiscount = new CampaignConversionFieldMappingItem( 'transactionDiscount', true, '%', 2 );
        underTest.fieldMappingItems = setting;

        // when
        const actual = underTest.areFieldMappingItemsInvalid;

        // then
        expect( actual ).toBe( false );
    } );

    it( 'Method areFieldMappingItemsInvalid SHOULD set isFieldMappingItemsValid to false WHEN fieldMappingItem that isSplit is false is included in fieldMappingItems', () => {
        // given
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        setting.transactionId = new CampaignConversionFieldMappingItem( 'transactionId', false, '', 0 );
        setting.transactionDiscount = new CampaignConversionFieldMappingItem( 'transactionDiscount', true, '%', 2 );
        underTest.fieldMappingItems = setting;

        // when
        const actual = underTest.areFieldMappingItemsInvalid;

        // then
        expect( actual ).toBe( false );
    } );

    it( 'Method areFieldMappingItemsInvalid SHOULD set isFieldMappingItemsValid to true WHEN fieldMappingItem that separator is empty is included in fieldMappingItems', () => {
        // given
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        setting.transactionId = new CampaignConversionFieldMappingItem( 'transactionId', true, '', 1 );
        setting.transactionDiscount = new CampaignConversionFieldMappingItem( 'transactionDiscount', true, '%', 2 );
        underTest.fieldMappingItems = setting;

        // when
        const actual = underTest.areFieldMappingItemsInvalid;

        // then
        expect( actual ).toBe( true );
    } );

    it( 'Method areFieldMappingItemsInvalid SHOULD set isFieldMappingItemsValid to false WHEN fieldMappingItem targetIndex is zero', () => {
        // given
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        setting.transactionId = new CampaignConversionFieldMappingItem( 'transactionId', true, '#', 0 );
        setting.transactionDiscount = new CampaignConversionFieldMappingItem( 'transactionDiscount', true, '%', 2 );
        underTest.fieldMappingItems = setting;

        // when
        const actual = underTest.areFieldMappingItemsInvalid;

        // then
        expect( actual ).toBe( false );
    } );

    it( 'Method isBranchCodeMappingInvalid SHOULD return false WHEN branch code mapping has index and length', () => {
        // given
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );

        // when
        const actual = underTest.isBranchCodeMappingInvalid;

        // then
        expect( actual ).toBe( false );
    } );

    it( 'Method isBranchCodeMappingInvalid SHOULD return false WHEN branch code mapping is empty', () => {
        // given
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping();

        // when
        const actual = underTest.isBranchCodeMappingInvalid;

        // then
        expect( actual ).toBe( false );
    } );

    it( 'Method isBranchCodeMappingInvalid SHOULD return true WHEN branch code mapping has only index', () => {
        // given
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, null );

        // when
        const actual = underTest.isBranchCodeMappingInvalid;

        // then
        expect( actual ).toBe( true );
    } );

    it( 'Method isBranchCodeMappingInvalid SHOULD return true WHEN branch code mapping has only length', () => {
        // given
        underTest.branchCodeMapping =
            new CampaignConversionBranchCodeMapping( null, 2 );

        // when
        const actual = underTest.isBranchCodeMappingInvalid;

        // then
        expect( actual ).toBe( true );
    } );
} );

function assertFieldMappingSetting(
    settingItem: CampaignConversionFieldMappingItem,
    expectedValue: string,
    expectedIsSplit: boolean,
    expectedSeparator: string,
    expectedTargetIndex: number ): void {
    expect( settingItem.value ).toBe( expectedValue );
    expect( settingItem.isSplit ).toBe( expectedIsSplit );
    expect( settingItem.separator ).toBe( expectedSeparator );
    expect( settingItem.targetIndex ).toBe( expectedTargetIndex );
}

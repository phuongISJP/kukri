import { inject, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from "@angular/common/http";
import { ActivatedRoute, Router, Params } from "@angular/router";
import * as moment from 'moment';
import { Observable, of, throwError } from 'rxjs'
import { CampaignBudget, ItemGroup } from '../../../../app/shared/models/';
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from '../../../../app/shared/services/';
import { BaseComponent } from 'src/app/istools/campaign-budget/base-component';
import { Response, ResponseOptions } from "@angular/http";


class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }

    insertCampaignBudget( campaignId: number, campaignBudget: CampaignBudget ): Observable<any> {
        return null;
    }

    getCampaignBudget( budgetId: number ): Observable<CampaignBudget> {
        return null;
    }

    updateCampaignBudget( campaignId: number, campaignBudget: CampaignBudget ): Observable<any> {
        return null;
    }
};

class MockDateRangePickerService {
    generateDateSinglePickerOptions( date: string, previousPaymentDateAvailable: number,
        nextPaymentDateAvailable: number, dateFormat: string ): any {
        return null;
    }
};

class MockMomentService {
    longMonthFormat: string = 'MMM YYYY';

    getDateToday(): string {
        return null;
    }

    getMonthToday(): string {
        return null;
    }

    getMomentDate( date: string ): any {
        return null;
    }

    formatMonth( momentDate: any, monthFormat: string ): string {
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

describe( 'BaseComponent Test', () => {
    let underTest: BaseComponent;

    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockRouter = new MockRouter();

    let mockActivatedParameter: ActivatedRoute;
    let mockCampaignParameter: CampaignService;
    let mockDateRangePickerParameter: DateRangePickerService;
    let mockMomentParameter: MomentService;
    let mockPermissionParameter: PermissionService;
    let mockRouterParameter: Router;

    const prefixErrorMessage: string = 'Failed to show the campaign budget settings. Please try again. ';
    const submitErrorMessage: string = 'Failed to submit the campaign budget settings. Please try again. '
    const duplicateBudgetErrorMessage: string =  'Budget with the same month and type has existed. Please confirm in the budget list and update it if necessary.';
    const expectedErrorMessage: string = ' "Error message"';
    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );

    const today: string = '2021-11-08';
    const campaignId = 123;
    const budgetId: number = 22;
    const name: string = 'Test Budget name';
    const month: string = '2021-12';
    const type: string = 'CONVERSION_COUNT';
    const cap: number = 90000;
    const progress: number = 11.11;
    const status: string = 'ENABLE';
    const emailSenderLimit: number = 85000;
    const currencyCode: string = '';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: Router, useValue: mockRouter },
            ]
        });
    });

    beforeEach(
        inject(
            [
                ActivatedRoute,
                CampaignService, 
                DateRangePickerService,
                MomentService,
                PermissionService,
                Router
            ],
        (
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            permissionService: PermissionService,
            router: Router
        ) => {
            mockActivatedParameter = activatedRoute;
            mockCampaignParameter = campaignService;
            mockDateRangePickerParameter = dateRangePickerService;
            mockMomentParameter = momentService;
            mockPermissionParameter = permissionService;
            mockRouterParameter = router;
            underTest = new BaseComponent(
                    activatedRoute,
                    campaignService,
                    dateRangePickerService,
                    momentService,
                    permissionService,
                    router );
        }) );

    it( 'Method ngOnInit SHOULD call loadCampaignDetails method and set isPermissibleToEdit to true WHEN staff has permission', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'moveToListPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( true );
        expect( underTest.loadCampaignDetails ).toHaveBeenCalled();
        expect( underTest.moveToListPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD move to list page and set isPermissibleToEdit to false WHEN staff does not have permission', () => {
        // given
        const urlParams = { 'campaignId': campaignId };
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'initPage' ).and.stub();
        spyOn( underTest, 'moveToListPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.moveToListPage ).toHaveBeenCalled();
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.initPage ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call handleError method WHEN hasPermission method throws an exception', () => {
        // given
        underTest.isPermissibleToEdit = false;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'loadCampaignDetails' ).and.stub();
        spyOn( underTest, 'initPage' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'moveToListPage' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isPermissibleToEdit ).toBe( false );
        expect( underTest.handleError ).toHaveBeenCalledWith( prefixErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.loadCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.initPage ).not.toHaveBeenCalled();
        expect( underTest.moveToListPage ).not.toHaveBeenCalled();
    } );

    it( 'Method loadCampaignDetails SHOULD set correct data details and call initPage method WHEN url parameter has numeric campaign id and campaign name is found and isNew flag is true', () => {
        // given
        const urlParams = { 'campaignId': campaignId };

        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( 'campaignName' ) );
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( month );
        spyOn( underTest, 'getCampaignBudget' ).and.stub();
        spyOn( underTest, 'initPage' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.campaignBudget.id ).toBe( 0 );
        expect( underTest.campaignBudget.name ).toBe( '' );
        expect( underTest.campaignBudget.month ).toBe( month );
        expect( underTest.campaignBudget.type ).toBe( 'CONVERSION_TOTAL_COMMISSION' );
        expect( underTest.campaignBudget.cap ).toBeNull();
        expect( underTest.campaignBudget.progress ).toBeNull();
        expect( underTest.campaignBudget.status ).toBe( 'ENABLE' );
        expect( underTest.campaignBudget.emailSenderLimit ).toBeNull();
        expect( underTest.isLoading ).toBeFalsy();

        expect( mockMomentService.getMonthToday ).toHaveBeenCalled();
        expect( underTest.getCampaignBudget ).not.toHaveBeenCalled();
        expect( underTest.initPage ).toHaveBeenCalled();
    });

    it( 'Method loadCampaignDetails SHOULD set correct data details and call getCampaignBudget method and not call initPage method WHEN url parameters have numeric campaign ID and campaign name is found and isNew flag is false', () => {
        // given
        const urlParams = { 'campaignId': campaignId, 'budgetId': budgetId };
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );
        underTest.isNew = false;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( of( 'campaignName' ) );
        spyOn( mockMomentService, 'getMonthToday' ).and.stub;
        spyOn( underTest, 'getCampaignBudget' ).and.stub();
        spyOn( underTest, 'initPage' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.errorMessage ).toBe( '' );
        expect( underTest.campaignName ).toBe( 'campaignName' );
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.budgetId ).toBe( budgetId );
        expect( underTest.isLoading ).toBeFalsy();

        expect( mockMomentService.getMonthToday ).not.toHaveBeenCalled();
        expect( underTest.getCampaignBudget ).toHaveBeenCalled();
        expect( underTest.initPage ).not.toHaveBeenCalled();
    });

    it( 'Method loadCampaignDetails SHOULD set correct data details WHEN url parameter has numeric campaign ID and getting campaign by id get error ', () => {
        // given
        const urlParams = { 'campaignId': campaignId };
        underTest.isNew = true;
        mockActivatedParameter.params = of( urlParams );
        spyOn( mockCampaignService, 'getCampaignName' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignDetails();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign name is not found ' + '<br><br>' + expectedErrorMessage );
    });

    it( 'Method getCampaignBudget SHOULD do nothing WHEN budgetId is undefined', () => {
        // given
        spyOn( mockCampaignService, 'getCampaignBudget' ).and.stub();
        spyOn( underTest, 'getCampaignBudgetTypeName' ).and.stub();
        spyOn( underTest, 'onBudgetTypeChanged' ).and.stub();
        underTest.budgetId = undefined;

        // when
        underTest.getCampaignBudget();

        // then
        expect( mockCampaignService.getCampaignBudget ).not.toHaveBeenCalled();
        expect( underTest.getCampaignBudgetTypeName ).not.toHaveBeenCalled();
        expect( underTest.onBudgetTypeChanged ).not.toHaveBeenCalled();
    });

    it( 'Method getCampaignBudget SHOULD set correct data WHEN budgetId is not undefined and isEdit flag is false and campaign budget is found', () => {
        // given
        const displayCampaignBudgetTypeName = 'Conversion count';
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );

        spyOn( mockCampaignService, 'getCampaignBudget' ).and.returnValue( of( campaignBudget ) );
        spyOn( underTest, 'getCampaignBudgetTypeName' ).and.returnValue( displayCampaignBudgetTypeName );
        spyOn( underTest, 'onBudgetTypeChanged' ).and.stub();
        underTest.budgetId = budgetId;
        underTest.isEdit = false;
        underTest.errorMessage = expectedErrorMessage;

        // when
        underTest.getCampaignBudget();

        // then
        expect( underTest.campaignBudget ).toBe( campaignBudget );
        expect( underTest.campaignBudgetTypeName ).toBe( displayCampaignBudgetTypeName );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.errorMessage ).toBe( '' );

        expect( mockCampaignService.getCampaignBudget ).toHaveBeenCalledWith( budgetId );
        expect( underTest.getCampaignBudgetTypeName ).toHaveBeenCalledWith( type );
        expect( underTest.onBudgetTypeChanged ).not.toHaveBeenCalled();
    });

    it( 'Method getCampaignBudget SHOULD set correct data WHEN budgetId is not undefined and isEdit flag is true and campaign budget is found', () => {
        // given
        const displayCampaignBudgetTypeName = 'Conversion count';
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, 0 );
        const budgetType: ItemGroup = new ItemGroup( displayCampaignBudgetTypeName, type );
        const budgetDate = moment( '2021-12-01' );
        const budgetMonth = 'Dev 2021';

        spyOn( mockCampaignService, 'getCampaignBudget' ).and.returnValue( of( campaignBudget ) );
        spyOn( underTest, 'getCampaignBudgetTypeName' ).and.returnValue( displayCampaignBudgetTypeName );
        spyOn( underTest, 'onBudgetTypeChanged' ).and.stub();
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue( budgetDate );
        spyOn( mockMomentService, 'formatMonth' ).and.returnValue( budgetMonth );
        underTest.budgetId = budgetId;
        underTest.isEdit = true;
        underTest.errorMessage = expectedErrorMessage;

        // when
        underTest.getCampaignBudget();

        // then
        expect( underTest.campaignBudget ).toBe( campaignBudget );
        expect( underTest.campaignBudget.emailSenderLimit ).toBeNull();
        expect( underTest.campaignBudgetTypeName ).toBe( '' );
        expect( underTest.budgetMonth ).toBe( budgetMonth );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.errorMessage ).toBe( '' );

        expect( mockCampaignService.getCampaignBudget ).toHaveBeenCalledWith( budgetId );
        expect( underTest.getCampaignBudgetTypeName ).toHaveBeenCalledWith( type );
        expect( underTest.onBudgetTypeChanged ).toHaveBeenCalledWith( budgetType );
        expect( mockMomentService.getMomentDate ).toHaveBeenCalledWith( '2021-12-01' );
        expect( mockMomentService.formatMonth ).toHaveBeenCalledWith( budgetDate, mockMomentService.longMonthFormat );
    });

    it( 'Method getCampaignBudget SHOULD call handleError method WHEN budgetId is not undefined and getCampaignBudget method throws an exception', () => {
        // given
        spyOn( mockCampaignService, 'getCampaignBudget' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'getCampaignBudgetTypeName' ).and.stub();
        spyOn( underTest, 'onBudgetTypeChanged' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();
        underTest.budgetId = budgetId;

        // when
        underTest.getCampaignBudget();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCampaignService.getCampaignBudget ).toHaveBeenCalledWith( budgetId );
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign budget is not found ' + '<br><br>' + expectedErrorMessage );
        expect( underTest.getCampaignBudgetTypeName ).not.toHaveBeenCalled();
        expect( underTest.onBudgetTypeChanged ).not.toHaveBeenCalled();
    });

    it( 'Method handleError SHOULD set correct data WHEN called', () => {
        // given
        const errorMessage: string = '';
        underTest.isLoading = true;
        underTest.campaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );

        // when
        underTest.handleError( errorMessage );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.errorMessage ).toBe( errorMessage );
    });

    it( 'Method initPage SHOULD call setMonthPicker method and set correct data WHEN called', () => {
        // given
        spyOn( underTest, 'setMonthPicker' ).and.stub();

        // when
        underTest.initPage();

        // then
        expect( underTest.setMonthPicker ).toHaveBeenCalled();

        expect( underTest.budgetTypes[0].name ).toBe( 'Conversion total commission' );
        expect( underTest.budgetTypes[0].value ).toBe( 'CONVERSION_TOTAL_COMMISSION' );
        expect( underTest.budgetTypes[1].name ).toBe( 'Conversion count' );
        expect( underTest.budgetTypes[1].value ).toBe( 'CONVERSION_COUNT' );
        expect( underTest.budgetTypes[2].name ).toBe( 'Click total commission' );
        expect( underTest.budgetTypes[2].value ).toBe( 'CLICK_TOTAL_COMMISSION' );
        expect( underTest.budgetTypes[3].name ).toBe( 'Click count' );
        expect( underTest.budgetTypes[3].value ).toBe( 'CLICK_COUNT' );

        expect( underTest.emailSenderStatus[0].name ).toBe( 'Yes' );
        expect( underTest.emailSenderStatus[0].value ).toBe( 'ENABLE' );
        expect( underTest.emailSenderStatus[1].name ).toBe( 'No' );
        expect( underTest.emailSenderStatus[1].value ).toBe( 'DISABLE' );
    });

    it( 'Method setMonthPicker SHOULD call correct method WHEN isNew flag is true', () => {
        // given
        underTest.isNew = true;
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( today );
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.stub();

        // when
        underTest.setMonthPicker();

        // then
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).toHaveBeenCalledWith( 
                today, 0, -330, 'MMM YYYY' );
    });

    it( 'Method setMonthPicker SHOULD not call methods WHEN isNew flag is false', () => {
        // given
        underTest.isNew = false;
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( today );
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.stub();

        // when
        underTest.setMonthPicker();

        // then
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).not.toHaveBeenCalled();
        expect( mockMomentService.getDateToday ).not.toHaveBeenCalled();
    });

    it( 'Method submitCampaignBudget SHOULD call createCampaignBudget method WHEN isNew flag is true', () => {
        // given
        underTest.isNew = true;
        spyOn( underTest, 'createCampaignBudget' ).and.stub();

        // when
        underTest.submitCampaignBudget();

        // then
        expect( underTest.createCampaignBudget ).toHaveBeenCalled();
    });

    it( 'Method submitCampaignBudget SHOULD call updateCampaignBudget method WHEN isNew flag is false and isEdit is true', () => {
        // given
        underTest.isNew = false;
        underTest.isEdit = true;
        spyOn( underTest, 'createCampaignBudget' ).and.stub();
        spyOn( underTest, 'updateCampaignBudget' ).and.stub();

        // when
        underTest.submitCampaignBudget();

        // then
        expect( underTest.updateCampaignBudget ).toHaveBeenCalled();
        expect( underTest.createCampaignBudget ).not.toHaveBeenCalled();
    });

    it( 'Method createCampaignBudget SHOULD call insertCampaignBudget and handleError method WHEN inserting campaign budget is successful and response data is zero', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );
        const budgetId: number = 0;
        const response = { data: budgetId, isStatusOk: true };

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'insertCampaignBudget' ).and.returnValue( of( response ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.createCampaignBudget();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCampaignService.insertCampaignBudget ).toHaveBeenCalledWith( campaignId, campaignBudget );
        expect( underTest.handleError ).toHaveBeenCalledWith( duplicateBudgetErrorMessage );
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    });

    it( 'Method createCampaignBudget SHOULD call insertCampaignBudget and moveToDetailPage method WHEN inserting campaign budget is successful and response data is not zero', () => {
        // given
        const budgetStatus: string = 'DISABLE';
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, budgetStatus, null );
        const budgetId: number = 22;
        const response = { data: budgetId, isStatusOk: true };
        const expectedCampaignBudget: CampaignBudget = createCampaignBudget( name, cap, budgetStatus, 0 );

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'insertCampaignBudget' ).and.returnValue( of( response ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.createCampaignBudget();

        // then
        expect( mockCampaignService.insertCampaignBudget ).toHaveBeenCalledWith( campaignId, expectedCampaignBudget );
        expect( underTest.moveToDetailPage ).toHaveBeenCalledWith( '../../detail/', budgetId );
        expect( underTest.handleError ).not.toHaveBeenCalled();
    });

    it( 'Method createCampaignBudget SHOULD call insertCampaignBudget and handleError method WHEN insertCampaignBudget method throws an exception', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'insertCampaignBudget' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.createCampaignBudget();

        // then
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
        expect( underTest.handleError ).toHaveBeenCalledWith( submitErrorMessage + '<br><br>' + expectedErrorMessage );
    });

    it( 'Method updateCampaignBudget SHOULD call updateCampaignBudget and handleError method WHEN updating campaign budget is successful and response data is zero', () => {
        // given
        const budgetStatus = 'DISABLE';
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, budgetStatus, null );
        const budgetId: number = 0;
        const response = { data: budgetId, isStatusOk: true };
        const expectedCampaignBudget: CampaignBudget = createCampaignBudget( name, cap, budgetStatus, 0 );

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'updateCampaignBudget' ).and.returnValue( of( response ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.updateCampaignBudget();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCampaignService.updateCampaignBudget ).toHaveBeenCalledWith( campaignId, expectedCampaignBudget );
        expect( underTest.handleError ).toHaveBeenCalledWith( duplicateBudgetErrorMessage );
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    });

    it( 'Method updateCampaignBudget SHOULD call updateCampaignBudget and moveToDetailPage method WHEN updating campaign budget is successful and response data is not zero', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );
        const budgetId: number = 33;
        const response = { data: budgetId, isStatusOk: true };

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'updateCampaignBudget' ).and.returnValue( of( response ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'moveToDetailPage' ).and.stub();

        // when
        underTest.updateCampaignBudget();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCampaignService.updateCampaignBudget ).toHaveBeenCalledWith( campaignId, campaignBudget );
        expect( underTest.moveToDetailPage ).toHaveBeenCalledWith( '../../../detail/', budgetId );
        expect( underTest.handleError ).not.toHaveBeenCalled();
    });

    it( 'Method updateCampaignBudget SHOULD call updateCampaignBudget and handleError method WHEN updateCampaignBudget method throws an exception', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, cap, status, emailSenderLimit );

        underTest.campaignId = campaignId;
        underTest.campaignBudget = campaignBudget;
        spyOn( mockCampaignService, 'updateCampaignBudget' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'moveToDetailPage' ).and.stub();
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.updateCampaignBudget();

        // then
        expect( underTest.handleError ).toHaveBeenCalledWith( submitErrorMessage + '<br><br>' + expectedErrorMessage );
        expect( underTest.moveToDetailPage ).not.toHaveBeenCalled();
    });

    it( 'Method isValidEmailSenderLimit SHOULD return true WHEN cap is greater than email sender limit', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, 1000, status, 999 );
        underTest.campaignBudget = campaignBudget;

        // when
        const actual: boolean = underTest.isValidEmailSenderLimit();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidEmailSenderLimit SHOULD return true WHEN cap and email sender limit are same', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, 1000, status, 1000 );
        underTest.campaignBudget = campaignBudget;

        // when
        const actual: boolean = underTest.isValidEmailSenderLimit();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isValidEmailSenderLimit SHOULD return false WHEN email sender limit is greater than cap', () => {
        // given
        const campaignBudget: CampaignBudget = createCampaignBudget( name, 1000, status, 1001 );
        underTest.campaignBudget = campaignBudget;

        // when
        const actual: boolean = underTest.isValidEmailSenderLimit();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidBudgetName SHOULD return false WHEN the triming budget name length is zero', () => {
        // given
        const budgetName = '   ';
        const campaignBudget: CampaignBudget = createCampaignBudget( budgetName, 1000, status, 1001 );
        underTest.campaignBudget = campaignBudget;

        // when
        const actual: boolean = underTest.isValidBudgetName();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isValidBudgetName SHOULD return true WHEN the triming budget name length is not zero', () => {
        // given
        const budgetName = '   a';
        const campaignBudget: CampaignBudget = createCampaignBudget( budgetName, 1000, status, 1001 );
        underTest.campaignBudget = campaignBudget;

        // when
        const actual: boolean = underTest.isValidBudgetName();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isOptionalEmailSenderLimit SHOULD return false WHEN status is ENABLE', () => {
        // when
        const actual: boolean = underTest.isOptionalEmailSenderLimit( status, emailSenderLimit );

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isOptionalEmailSenderLimit SHOULD return false WHEN status is DISABLE and emailSenderLimit is not null', () => {
        // when
        const actual: boolean = underTest.isOptionalEmailSenderLimit( 'DISABLE', emailSenderLimit );

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isOptionalEmailSenderLimit SHOULD return true WHEN status is DISABLE and emailSenderLimit is null', () => {
        // when
        const actual: boolean = underTest.isOptionalEmailSenderLimit( 'DISABLE', null );

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isInvalidCap SHOULD return false WHEN cap is null', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, null, status, emailSenderLimit );

        // when
        const actual: boolean = underTest.isInvalidCap();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isInvalidCap SHOULD return false WHEN cap is greater than zero', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, 1, status, emailSenderLimit );

        // when
        const actual: boolean = underTest.isInvalidCap();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isInvalidCap SHOULD return true WHEN cap is zero', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, 0, status, emailSenderLimit );

        // when
        const actual: boolean = underTest.isInvalidCap();

        // then
        expect( actual ).toBeTruthy();
    });

    it( 'Method isInvalidEmailSenderLimit SHOULD return false WHEN emailSenderLimit is null', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, cap, status, null );

        // when
        const actual: boolean = underTest.isInvalidEmailSenderLimit();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isInvalidEmailSenderLimit SHOULD return false WHEN emailSenderLimit is greater than zero', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, cap, status, 1 );

        // when
        const actual: boolean = underTest.isInvalidEmailSenderLimit();

        // then
        expect( actual ).toBeFalsy();
    });

    it( 'Method isInvalidEmailSenderLimit SHOULD return true WHEN emailSenderLimit is zero', () => {
        // given
        underTest.campaignBudget = createCampaignBudget( name, cap, status, 0 );

        // when
        const actual: boolean = underTest.isInvalidEmailSenderLimit();

        // then
        expect( actual ).toBeTruthy();
    });

    function createCampaignBudget( name:string, cap:number, status:string, emailSenderLimit:number ): CampaignBudget {
        return new CampaignBudget( budgetId, name, month, type, cap, progress, status, emailSenderLimit, currencyCode );
    }

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});
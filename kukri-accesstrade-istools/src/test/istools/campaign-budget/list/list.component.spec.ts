import { inject, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from "@angular/common/http";
import { Response, ResponseOptions } from "@angular/http";
import { ActivatedRoute, Router, Params } from "@angular/router";
import { Observable, of, throwError } from 'rxjs'
import * as moment from 'moment';
import { CampaignBudget } from '../../../../app/shared/models/';
import {
    CampaignService,
    DateRangePickerService,
    MomentService,
    PermissionService
} from '../../../../app/shared/services/';
import { ListComponent } from 'src/app/istools/campaign-budget/list';

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignService {
    getCampaignName( campaignId: number ): Observable<string> {
        return null;
    }

    getCampaignBudgets( campaignId: number, fromMonth: string, toMonth: string ): Observable<CampaignBudget[]> {
        return null;
    }

    deleteCampaignBudget( budgetId: number ): Observable<boolean> {
        return null;
    }
};

class MockDateRangePickerService {
    generateMonthRangePickerOptions( startDate: string, endDate: string ): any {
        return null;
    }
};

class MockMomentService {
    defaultMonthFormat: string = 'YYYY-MM';

    getMonthMonthsBefore( numberOfMonthsBefore: number ): string {
        return null;
    }

    getMonthToday(): string {
        return null;
    }

    getMomentDate( date: string ): any {
        return null;
    }

    formatMonth( momentDate: any, monthFormat: string = this.defaultMonthFormat ): string {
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

describe( 'ListComponent Test', () => {
    let underTest: ListComponent;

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

    const fromMonthsBefore: number = 0;
    const monthPeriod: number = 11;

    const errorParameter: {} = { error: "Error message" };
    const errorResponse = new HttpErrorResponse( errorParameter );

    const campaignId: number = 123;
    const fromMonth: string = '2021-12';
    const toMonth: string = '2022-01';
    const fromMonthMoment = moment( '2021-12-11' );
    const toMonthMoment = moment( '2022-01-03' );

    const budgetId = 33;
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
            underTest = new ListComponent(
                    activatedRoute,
                    campaignService,
                    dateRangePickerService,
                    momentService,
                    permissionService,
                    router );
        }) );

    it( 'Method initMonthRangePicker SHOULD set correct data WHEN called', () => {
        // given
        const monthRangePicker: any = { options:[ { maxDate: null, minDate: null } ] };
        spyOn( mockMomentService, 'getMonthMonthsBefore' ).and.returnValue( fromMonth );
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( toMonth );
        spyOn( mockDateRangePickerService, 'generateMonthRangePickerOptions' ).and.returnValue( monthRangePicker );
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue( fromMonthMoment );

        // when
        underTest.initMonthRangePicker();

        // then
        expect( underTest.fromMonth ).toBe( fromMonth );
        expect( underTest.toMonth ).toBe( toMonth );
        expect( underTest.monthRangePicker.options.maxDate ).toBe( fromMonthMoment );
        expect( underTest.monthRangePicker.options.minDate ).toBe( fromMonthMoment );
        expect( mockMomentService.getMonthMonthsBefore ).toHaveBeenCalledWith( fromMonthsBefore );
        expect( mockMomentService.getMonthToday ).toHaveBeenCalled();
        expect( mockDateRangePickerService.generateMonthRangePickerOptions ).toHaveBeenCalledWith( fromMonth, toMonth );
        expect( mockMomentService.getMomentDate ).toHaveBeenCalledWith( toMonth );
        expect( mockMomentService.getMonthMonthsBefore ).toHaveBeenCalledWith( monthPeriod );
        expect( mockMomentService.getMomentDate ).toHaveBeenCalledWith( fromMonth );
    } );

    it( 'Method loadCampaignBudgets SHOULD set correct data WHEN campaign budgets is found', () => {
        // given
        const campaignbudgets: CampaignBudget[] = [];
        underTest.isLoading = true;
        underTest.campaignId = campaignId;
        underTest.fromMonth = fromMonth;
        underTest.toMonth = toMonth;
        spyOn( mockCampaignService, 'getCampaignBudgets' ).and.returnValue( of( campaignbudgets ) );

        // when
        underTest.loadCampaignBudgets();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.campaignBudgets ).toBe( campaignbudgets );
        expect( mockCampaignService.getCampaignBudgets ).toHaveBeenCalledWith( campaignId, fromMonth, toMonth );
    });

    it( 'Method loadCampaignBudgets SHOULD set correct data and call handleError method WHEN getCampaignBudgets method throws an exception', () => {
        // given
        underTest.isLoading = true;
        underTest.campaignId = campaignId;
        underTest.fromMonth = fromMonth;
        underTest.toMonth = toMonth;
        spyOn( mockCampaignService, 'getCampaignBudgets' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();

        // when
        underTest.loadCampaignBudgets();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign budgets is not found <br><br> "Error message"' );
        expect( mockCampaignService.getCampaignBudgets ).toHaveBeenCalledWith( campaignId, fromMonth, toMonth );
    });

    it( 'Method onMonthRangeSelected SHOULD set correct data method WHEN called', () => {
        const momentRange: any = { start:fromMonthMoment, end: toMonthMoment };
        spyOn( mockMomentService, 'formatMonth' ).and.returnValue( fromMonth );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.fromMonth ).toBe( fromMonth );
        expect( underTest.toMonth ).toBe( fromMonth );
        expect( mockMomentService.formatMonth ).toHaveBeenCalledWith( fromMonthMoment );
        expect( mockMomentService.formatMonth ).toHaveBeenCalledWith( toMonthMoment );
    });

    it( 'Method showCampaignBudget SHOULD call loadCampaignBudgets method WHEN called', () => {
        spyOn( underTest, 'loadCampaignBudgets' ).and.stub();

        // when
        underTest.showCampaignBudget();

        // then
        expect( underTest.loadCampaignBudgets ).toHaveBeenCalled();
    });

    it( 'Method confirmDeletion SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
        // given
        const budgetId1: number = 111;
        const budgetId2: number = 222;
        const campaignbudget1: CampaignBudget = createCampaignBudget( budgetId1 );
        const campaignbudget2: CampaignBudget = createCampaignBudget( budgetId2 );
        const campaignbudgets: CampaignBudget[] = [ campaignbudget1, campaignbudget2 ];
        underTest.campaignBudgets = campaignbudgets;

        spyOn( underTest, 'setPopupConfiguration' ).and.stub;

        // when
        underTest.confirmDeletion( budgetId2 );

        // then
        expect( underTest.campaignBudgetToDelete ).toBe( campaignbudget2 );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    });

    it( 'Method setPopupConfiguration SHOULD set correct data WHEN called', () => {
        // given
        underTest.campaignId = campaignId;
        underTest.campaignName = "Campaign name"
        underTest.campaignBudgetToDelete = createCampaignBudget( budgetId );

        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.popupConfiguration.title ).toBe( 'Confirmation' );
        expect( underTest.popupConfiguration.actionCancellationButtonName ).toBe( 'Cancel' );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toBe( 'Delete' );
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBeTruthy();
        expect( underTest.popupConfiguration.leftButtonStyle ).toBe( 'btn-danger' );
        expect( underTest.popupConfiguration.messageWithInnerHtml ).toBe( 
                'Delete <br/>' +
                '- Campaign: [123] Campaign name <br/>' +
                '- Month: 2021-12 <br/>' +
                '- Budget: [33] Test Budget name');
        expect( underTest.isVisible ).toBeTruthy();
    });

    it( 'Method confirmPopup SHOULD call deleteCampaignBudget method WHEN given isDeletionConfirmed is true', () => {
        // given
        const isDeletionConfirmed = true;
        underTest.campaignBudgetToDelete = createCampaignBudget( budgetId );
        spyOn( underTest, 'deleteCampaignBudget' ).and.stub();
        spyOn( underTest, 'cancelDeletion' ).and.stub();

        // when
        underTest.confirmPopup( isDeletionConfirmed );

        // then
        expect( underTest.deleteCampaignBudget ).toHaveBeenCalledWith( budgetId );
        expect( underTest.cancelDeletion ).not.toHaveBeenCalled();
    });

    it( 'Method confirmPopup SHOULD call cancelDeletion method WHEN given isDeletionConfirmed is false', () => {
        // given
        const isDeletionConfirmed = false;
        spyOn( underTest, 'cancelDeletion' ).and.stub();
        spyOn( underTest, 'deleteCampaignBudget' ).and.stub();

        // when
        underTest.confirmPopup( isDeletionConfirmed );

        // then
        expect( underTest.cancelDeletion ).toHaveBeenCalled();
        expect( underTest.deleteCampaignBudget ).not.toHaveBeenCalled();
    });

    it( 'Method deleteCampaignBudget SHOULD set correct data and call loadCampaignBudgets method WHEN campaign delete is success', () => {
        // given
        underTest.isLoading = true;
        underTest.isVisible = true;
        spyOn( mockCampaignService, 'deleteCampaignBudget' ).and.returnValue( of( true ) );
        spyOn( underTest, 'loadCampaignBudgets' ).and.stub();

        // when
        underTest.deleteCampaignBudget( budgetId );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isVisible ).toBeFalsy();
        expect( mockCampaignService.deleteCampaignBudget ).toHaveBeenCalledWith( budgetId );
        expect( underTest.loadCampaignBudgets ).toHaveBeenCalled();
    });

    it( 'Method deleteCampaignBudget SHOULD set correct data and call handleError method WHEN deleteCampaignBudget method throws an exception', () => {
        // given
        underTest.isLoading = true;
        underTest.isVisible = true;
        spyOn( mockCampaignService, 'deleteCampaignBudget' ).and.returnValue( throwError( errorResponse ) );
        spyOn( underTest, 'handleError' ).and.stub();
        spyOn( underTest, 'loadCampaignBudgets' ).and.stub();

        // when
        underTest.deleteCampaignBudget( budgetId );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isVisible ).toBeFalsy();
        expect( underTest.handleError ).toHaveBeenCalledWith( 'Campaign budgets is not deleted <br><br> "Error message"' );
        expect( underTest.loadCampaignBudgets ).not.toHaveBeenCalled();
    });

    it( 'Method cancelDeletion SHOULD set correct data WHEN called', () => {
        // given
        underTest.isVisible = true;
        underTest.campaignBudgetToDelete = createCampaignBudget( budgetId );

        // when
        underTest.cancelDeletion();

        // then
        expect( underTest.campaignBudgetToDelete ).toBeNull();
        expect( underTest.isVisible ).toBeFalsy();
    });

    function createCampaignBudget( budgetId: number ): CampaignBudget {
        return new CampaignBudget( budgetId, name, month, type, cap, progress, status, emailSenderLimit, currencyCode );
    }
});
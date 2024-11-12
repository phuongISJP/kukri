import { inject, TestBed } from '@angular/core/testing';
import {
    AlertsService,
    BankAccountHistory,
    BankAccountHistoryDetails,
    DateRangePickerService,
    MomentService,
    PermissionService
} from '../../../app';
import { BankAccountHistoryComponent } from '../../../app/istools/report/bank-account-history';
import { BankAccountService } from '../../../app/shared/services/bank-account';
import { MatDialog } from '@angular/material/dialog';
import { Observable, of, throwError } from 'rxjs';
import {
    BankAccountHistoryDetailsModalComponent
} from '../../../app/istools/report/bank-account-history/bank-account-history-details-modal/bank-account-history-details-modal.component';
import { ChangeDetectorRef } from '@angular/core';

class MockDateRangePickerService {
    generateBankHistoryPeriodOptions( fromDate: string, toDate: string ): any {
        return {};
    }
}

class MockMomentService {
    getDateToday(): string {
        return '';
    }

    getMomentDateDaysBefore( days: number ): string {
        return '';
    }

    formatDate( date: string, format: string ): string {
        return '';
    }

    getMomentStartDateOfThisMonth(): string {
        return '';
    }
}

class MockBankAccountService {
    getBankAccountHistory(): Observable<any> {
        return null;
    }

    getBankAccountHistoryDetails(): Observable<any> {
        return null;
    }
}

class MockMatDialog {
    open() {
    }
}

class MockAlertsService {
    showError() {
    }
}

class MockPermissionService {
    hasPermission(): Observable<any> {
        return null;
    }
}

class MockChangeDetectorRef {
    detectChanges() {
    }
}

describe( 'BankAccountHistoryComponent Test', () => {
    let underTest: BankAccountHistoryComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockBankAccountService = new MockBankAccountService();
    const mockDialog = new MockMatDialog();
    const mockAlertsService = new MockAlertsService();
    const mockPermissionService = new MockPermissionService();
    const mockChangeDetectorRef = new MockChangeDetectorRef();
    const mockBankAccountHistory: BankAccountHistory[] = [
        {
            publisherId: 4,
            operation: 'UPDATE',
            updatedOn: '2024-09-19 08:40:59'
        },
        {
            publisherId: 5,
            operation: 'CREATE',
            updatedOn: '2024-09-19 08:40:59'
        },
        {
            publisherId: 6,
            operation: 'UPDATE',
            updatedOn: '2024-09-19 08:40:59'
        },
        {
            publisherId: 7,
            operation: 'CREATE',
            updatedOn: '2024-09-19 08:40:59'
        },
        {
            publisherId: 8,
            operation: 'UPDATE',
            updatedOn: '2024-09-19 08:40:59'
        },
    ];

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
            ]
        } );
    } );

    beforeEach( inject( [DateRangePickerService, MomentService, BankAccountService, MatDialog, AlertsService, PermissionService, ChangeDetectorRef],
        (
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            bankAccountService: BankAccountService,
            dialog: MatDialog,
            alertsService: AlertsService,
            permissionService: PermissionService,
            cdr: ChangeDetectorRef
        ) => {
            underTest = new BankAccountHistoryComponent(
                dateRangePickerService,
                momentService,
                bankAccountService,
                dialog,
                alertsService,
                permissionService,
                cdr
            );
        } ) );

    it( 'Method getBankHistoryData SHOULD return Bank Account History List WHEN user has permission', () => {
        // given
        const mockResponse: BankAccountHistory[] = mockBankAccountHistory;
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockBankAccountService, 'getBankAccountHistory' ).and.returnValue( of( mockResponse ) );

        // when
        underTest.getBankHistoryData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.bankAccountHistories ).toEqual( mockResponse );
        expect( underTest.totalItems ).toBe( mockResponse.length );
    } );

    it( 'Method getBankHistoryData SHOULD return empty list WHEN user does not have permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( false ) );

        // when
        underTest.getBankHistoryData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.bankAccountHistories ).toEqual( [] );
        expect( underTest.totalItems ).toBe( 0 );
    } );

    it( 'Method getBankHistoryData SHOULD handle error WHEN fetching bank account history fails', () => {
        // given
        underTest.conditions = { fromDate: '2020-01-01', toDate: '2020-01-01' };
        const err = { error: { errorMessage: 'error' } };
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );
        spyOn( mockBankAccountService, 'getBankAccountHistory' ).and.returnValue( throwError( err ) );
        spyOn( mockAlertsService, 'showError' ).and.stub();

        // when
        underTest.getBankHistoryData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAlertsService.showError ).toHaveBeenCalledWith( err.error.errorMessage );
    } );

    it( 'Method getBankAccountHistory SHOULD return Bank Account History List WHEN called successfully', () => {
        // given
        const mockResponse: BankAccountHistory[] = mockBankAccountHistory;
        spyOn( mockBankAccountService, 'getBankAccountHistory' ).and.returnValue( of( mockResponse ) );
        underTest.conditions = { fromDate: '2020-01-01', toDate: '2020-01-01' };

        // when
        underTest.getBankAccountHistory();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.bankAccountHistories ).toEqual( mockResponse );
        expect( underTest.totalItems ).toBe( mockResponse.length );
    } );

    it( 'Method getBankAccountHistory SHOULD throw error WHEN called failed', () => {
        // given
        underTest.conditions = { fromDate: '2020-01-01', toDate: '2020-01-01' };
        return spyOn( mockBankAccountService, 'getBankAccountHistory' ).and.returnValue( throwError( 'error' ) );

        // when
        underTest.getBankAccountHistory();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method getBankAccountHistoryDetails SHOULD return bank account history details WHEN called successfully', () => {
        // given
        const mockDetails = {
            bankId: 2,
            bankName: 'BANK TEST',
            branchName: 'TEST',
            accountNumber: '840932509',
            accountHolderName: 'TEST',
            accountType: 'CURRENT'
        } as BankAccountHistoryDetails;
        spyOn( mockBankAccountService, 'getBankAccountHistoryDetails' ).and.returnValue( of( mockDetails ) );
        spyOn( underTest, 'openDialog' ).and.stub();

        // when
        underTest.getBankAccountHistoryDetails( 1 );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.currentBankAccountHistoryDetails ).toEqual( mockDetails );
        expect( underTest.openDialog ).toHaveBeenCalledWith( mockDetails );
    } );

    it( 'Method getBankAccountHistoryDetails SHOULD set isLoading to false and isFailed to true WHEN fetching bank account history details fails', () => {
        // given
        spyOn( mockBankAccountService, 'getBankAccountHistoryDetails' ).and.returnValue( throwError( 'error' ) );
        spyOn( mockAlertsService, 'showError' ).and.stub();

        // when
        underTest.getBankAccountHistoryDetails( 1 );

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( mockAlertsService.showError ).toHaveBeenCalledWith( 'Unable to load publisher bank account!' );
    } );

    it( 'Method initDateRangePicker SHOULD initialize date range picker with correct dates WHEN called', () => {
        // given
        const today = '2024-09-19';
        const last30Days = '2024-08-21';
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( today );
        spyOn( mockMomentService, 'getMomentDateDaysBefore' ).and.returnValue( last30Days );
        spyOn( mockDateRangePickerService, 'generateBankHistoryPeriodOptions' ).and.returnValue( {} );

        // when
        underTest.initDateRangePicker();

        // then
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( mockMomentService.getMomentDateDaysBefore ).toHaveBeenCalledWith( 29 );
        expect( mockDateRangePickerService.generateBankHistoryPeriodOptions ).toHaveBeenCalledWith( last30Days, today );
        expect( underTest.dateRangePicker ).toEqual( {} );
    } );

    it( 'Method onDateRangeSelected SHOULD update fromDate and toDate and fetch bank account history when date range is selected', () => {
        // given
        const mockMomentRange = { start: '2024-08-01', end: '2024-08-31' };
        const formattedStartDate = '2024-08-01 00:00:00';
        const formattedEndDate = '2024-08-31 23:59:59';
        underTest.conditions = { fromDate: '', toDate: '' };
        spyOn( mockMomentService, 'formatDate' ).and.returnValues( formattedStartDate, formattedEndDate );
        spyOn( underTest, 'getBankAccountHistory' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.onDateRangeSelected( mockMomentRange );

        // then
        expect( underTest.fromDate ).toBe( formattedStartDate );
        expect( underTest.toDate ).toBe( formattedEndDate );
        expect( underTest.conditions.fromDate ).toBe( formattedStartDate );
        expect( underTest.conditions.toDate ).toBe( formattedEndDate );
        expect( underTest.getBankAccountHistory ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalled();
    } );

    it( 'Method initConditions SHOULD initialize conditions with the start date of this month and today\'s date', () => {
        // given
        const mockStartDate = '2024-09-01';
        const mockToday = '2024-09-19';
        spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( mockStartDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( mockToday );
        spyOn( mockMomentService, 'formatDate' ).and.returnValues( mockStartDate, mockToday );

        // when
        underTest.initConditions();

        // then
        expect( mockMomentService.getMomentStartDateOfThisMonth ).toHaveBeenCalled();
        expect( mockMomentService.getDateToday ).toHaveBeenCalled();
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( mockStartDate );
        expect( underTest.conditions.fromDate ).toBe( mockStartDate );
        expect( underTest.conditions.toDate ).toBe( mockToday );
    } );

    it( 'Method openDialog should open dialog with correct bank account details', () => {
        // given
        const mockDetails = {
            bankId: 2,
            bankName: 'BANK TEST',
            branchName: 'TEST',
            accountNumber: '840932509',
            accountHolderName: 'TEST',
            accountType: 'CURRENT'
        } as BankAccountHistoryDetails;
        spyOn( mockDialog, 'open' ).and.stub();

        // when
        underTest.openDialog( mockDetails );

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( BankAccountHistoryDetailsModalComponent, {
            width: '800px',
            maxHeight: '90vh',
            maxWidth: '90vw',
            data: mockDetails
        } );
    } );

    it( 'Method pageChanged SHOULD update currentPageData and item range correctly when page is changed', () => {
        // given
        underTest.itemGroups = [
            Array.from( { length: 10 }, ( _, i ) => ({ publisherId: i + 1 } as BankAccountHistory) ),
            Array.from( { length: 10 }, ( _, i ) => ({ publisherId: i + 11 } as BankAccountHistory) ),
            Array.from( { length: 10 }, ( _, i ) => ({ publisherId: i + 21 } as BankAccountHistory) )
        ];
        underTest.totalItems = 30;
        underTest.pageSize = 10;

        // when
        underTest.pageChanged( { currentPage: 2 } );

        // then
        expect( underTest.currentPageData ).toEqual( underTest.itemGroups[1] );
        expect( underTest.fromItem ).toBe( 11 );
        expect( underTest.toItem ).toBe( 20 );
    } );

    it( 'Method pageChanged SHOULD handle last page with fewer items correctly', () => {
        // given
        underTest.itemGroups = [
            Array.from( { length: 10 }, ( _, i ) => ({ publisherId: i + 1 } as BankAccountHistory) ),
            Array.from( { length: 10 }, ( _, i ) => ({ publisherId: i + 11 } as BankAccountHistory) ),
            Array.from( { length: 5 }, ( _, i ) => ({ publisherId: i + 21 } as BankAccountHistory) )
        ];
        underTest.totalItems = 25;
        underTest.pageSize = 10;

        // when
        underTest.pageChanged( { currentPage: 3 } );

        // then
        expect( underTest.currentPageData ).toEqual( underTest.itemGroups[2] );
        expect( underTest.fromItem ).toBe( 21 );
        expect( underTest.toItem ).toBe( 25 );
    } );
} );

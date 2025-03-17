import {
    AddBonusSettingDetailsComponent,
    AlertService,
    BonusDetailsComponent,
    bonusPermissions,
    BonusService,
    BonusSettingComponent,
    BonusSettingConditions,
    BonusSettingData,
    BonusSettingDetails,
    bonusType,
    CountryService,
    CreateBonusSettingComponent,
    dailyReportMaxDays,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    SharedFunctions,
    StaffAccountService
} from '../../../../app';
import { inject, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { Observable, of, throwError } from 'rxjs';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { ChangeDetectorRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

class MockBonusService {
    getBonusSettingDetails(): Observable<any> {
        return of();
    }

    getBonusSettingData(): Observable<any> {
        return of();
    }
}

class MockCountryService {
}

class MockMomentService {
    getMomentStartDateOfThisMonth() {
    }

    formatDate() {
    }

    getDateToday() {
    }
}

class MockLocalizationService {
}

class MockFileService {
}

class MockPermissionService {
    hasPermission( permissionName: string ): Observable<any> {
        return of( null );
    }
}

class MockStaffAccountService {
}

class MockDateRangePickerService {
}

class MockMatDialog {
    open() {
    }
}

class MockAlertService {
    showError() {
    }
}

class MockSharedFunctions {
    transformTextToNumberList() {
    }

    splitArrayIntoChunks() {
    }

    sortingBonusSettings( settings ) {
        return null;
    }
}

const mockBonusSettingData: BonusSettingData[] = [
    {
        bonusSettingId: 114,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'MERCHANT',
        budgetCap: 700000,
        status: true
    },
    {
        bonusSettingId: 115,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'MERCHANT',
        budgetCap: 312,
        status: true
    },
    {
        bonusSettingId: 116,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'MERCHANT',
        budgetCap: 221,
        status: true
    },
    {
        bonusSettingId: 118,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'AT',
        budgetCap: 1,
        status: true
    },
    {
        bonusSettingId: 120,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'AT',
        budgetCap: 23,
        status: true
    },
    {
        bonusSettingId: 122,
        campaignId: 342,
        campaignName: 'My HotelFinder Hotel Campaign',
        rewardTargetFrom: '2024-10-16',
        rewardTargetTo: '2024-10-16',
        paymentBy: 'AT',
        budgetCap: 23,
        status: true
    }
];

const mockBonusSettingDetails: BonusSettingDetails = {
    bonusSettingId: 123,
    bonusType: 'CONVERSION',
    campaignId: 342,
    siteIds: [
        31232,
        3123,
        12312,
        312,
        1323,
        12
    ],
    fromDate: '2024-10-16 00:00:00',
    toDate: '2024-10-16 23:59:59',
    paymentBy: 'MERCHANT',
    bonusOn: 'PUBLISHER_REWARD_APPROVED',
    budgetCap: 700000,
    calculationType: 'PERCENTAGE',
    status: true,
    settings: [
        {
            bonusSettingDetailsId: 11,
            greaterThanEqual: 11,
            lessThan: 0,
            publisherBonus: 11,
            atBonus: 11,
            merchantAgentBonus: 11,
            publisherAgentBonus: 11
        }
    ]
};

describe( 'BonusSettingComponent Test', () => {
    let underTest: BonusSettingComponent;
    const mockBonusService = new MockBonusService();
    const mockFileService = new MockFileService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMatDialog = new MockMatDialog();
    const mockAlertService = new MockAlertService();
    const mockSharedFunctions = new MockSharedFunctions();
    const mockChangeDetectorRef = jasmine.createSpyObj( 'ChangeDetectorRef', ['detectChanges'] );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: BonusService, useValue: mockBonusService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: AlertService, useValue: mockAlertService },
                { provide: SharedFunctions, useValue: mockSharedFunctions },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
            ]
        } );
    } );

    beforeEach( inject( [
            BonusService,
            FileService,
            CountryService,
            LocalizationService,
            MomentService,
            PermissionService,
            StaffAccountService,
            DateRangePickerService,
            MatDialog,
            AlertService,
            SharedFunctions,
            ChangeDetectorRef],
        ( bonusService: BonusService,
          fileService: FileService,
          countryService: CountryService,
          localizationService: LocalizationService,
          momentService: MomentService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          dateRangePickerService: DateRangePickerService,
          dialog: MatDialog,
          alertService: AlertService,
          fn: SharedFunctions,
          cdr: ChangeDetectorRef
        ) => {
            underTest = new BonusSettingComponent(
                bonusService,
                fileService,
                countryService,
                localizationService,
                momentService,
                permissionService,
                staffAccountService,
                dateRangePickerService,
                dialog,
                alertService,
                fn,
                cdr );
            underTest.filterForm = new FormGroup( {
                    period: new FormControl( '' ),
                    bonusType: new FormControl( 'FIXED' ),
                    bonusSettingId: new FormControl( null ),
                    statuses: new FormControl( [] ),
                    campaignId: new FormControl( null ),
                    siteIds: new FormControl( null ),
                }
            );
            underTest.conditions = new BonusSettingConditions(
                mockBonusSettingDetails.fromDate,
                mockBonusSettingDetails.toDate,
                );
            underTest.conditions.campaignId = mockBonusSettingDetails.campaignId;
            underTest.conditions.bonusType = mockBonusSettingDetails.bonusType;
        } ) );

    it( 'Method ngOnInit SHOULD not call other methods WHEN staff does not has permission', () => {
        // given
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValues(of(false), of(false), of(false));
        spyOn( underTest, 'initStatuses' ).and.stub();
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'initDateRangePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initStatuses ).not.toHaveBeenCalled();
        expect( underTest.initConditions ).not.toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).not.toHaveBeenCalled();
        expect(underTest.errorMessage).toEqual(bonusPermissions.noPermission);
    } );

    it( 'Method ngOnInit SHOULD initialize correct date range WHEN init', () => {
        // given
        spyOn( underTest, 'initDateRangePicker' );
        spyOn( mockPermissionService, 'hasPermission' ).and.returnValue( of( true ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initDateRangePicker ).toHaveBeenCalledWith(
            underTest.getConditions().fromDate,
            underTest.getConditions().toDate,
            dailyReportMaxDays
        );
    } );

    it( 'Method initConditions SHOULD set correct fromDate and toDate WHEN called', () => {
        // given
        const mockStartDate = '2023-01-01';
        const mockEndDate = '2023-01-31';
        spyOn( mockMomentService, 'getMomentStartDateOfThisMonth' ).and.returnValue( mockStartDate );
        spyOn( mockMomentService, 'formatDate' ).and.returnValue( mockStartDate );
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( mockEndDate );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions.fromDate ).toBe( mockStartDate );
        expect( underTest.conditions.toDate ).toBe( mockEndDate );
    } );

    it( 'Method initStatuses SHOULD set selectedStatuses correctly WHEN called', () => {
        // given
        underTest.statuses = [
            { name: 'Active', value: 'active', checked: true },
            { name: 'Inactive', value: 'inactive', checked: false }
        ];
        spyOn( underTest.filterForm.get( 'statuses' ), 'setValue' ).and.stub();

        // when
        underTest.initStatuses();

        // then
        expect( underTest.selectedStatuses ).toEqual( ['active'] );
        expect( underTest.filterForm.get( 'statuses' ).setValue ).toHaveBeenCalledWith( ['active'] );
    } );

    it( 'Method handleSearch SHOULD set isFixedBonus and conditions correctly WHEN called', () => {
        // given
        underTest.conditions = new BonusSettingConditions(
            '2023-01-01T00:00:00Z',
            '2023-01-31T23:59:59Z'
        );
        underTest.selectedStatuses = ['ACTIVE'];
        underTest.filterForm.setValue( {
            period: '2023-01-01 - 2023-01-31',
            bonusType: bonusType.fixed,
            campaignId: 123,
            siteIds: '1\n2\n3',
            bonusSettingId: 456,
            statuses: ['active']
        } );
        spyOn( mockSharedFunctions, 'transformTextToNumberList' ).and.returnValue( [1, 2, 3] );

        // when
        underTest.handleSearch();

        // then
        expect( underTest.isFixedBonus ).toBeTruthy();
        expect( underTest.conditions.bonusType ).toBe( bonusType.fixed );
        expect( underTest.conditions.campaignId ).toBe( 123 );
        expect( underTest.conditions.siteIds ).toEqual( [1, 2, 3] );
        expect( underTest.conditions.bonusSettingId ).toEqual( 456 );
        expect( underTest.conditions.statuses ).toEqual( ['ACTIVE'] );
        expect( mockSharedFunctions.transformTextToNumberList ).toHaveBeenCalledWith( '1\n2\n3' );
    } );

    it( 'Method getBonusSettingData SHOULD set correct states WHEN data is retrieved successfully', () => {
        // given
        const mockResponse: BonusSettingData[] = mockBonusSettingData;
        spyOn( mockBonusService, 'getBonusSettingData' ).and.returnValue( of( mockResponse ) );
        spyOn( mockSharedFunctions, 'splitArrayIntoChunks' ).and.returnValue( [mockResponse] );

        // when
        underTest.getBonusSettingData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.totalItems ).toBe( mockResponse.length );
        expect( underTest.isNoData ).toBeTruthy();
        expect( underTest.bonusSettingPages ).toEqual( [mockResponse] );
        expect( underTest.currentPageData ).toEqual( mockResponse );
        expect( underTest.fromItem ).toBe( 1 );
        expect( underTest.toItem ).toBe( underTest.pageSize );
    } );

    it( 'Method getBonusSettingData SHOULD set correct states WHEN no data is retrieved', () => {
        // given
        const mockResponse: BonusSettingData[] = [];
        spyOn( mockBonusService, 'getBonusSettingData' ).and.returnValue( of( mockResponse ) );
        spyOn( mockSharedFunctions, 'splitArrayIntoChunks' ).and.returnValue( [] );

        // when
        underTest.getBonusSettingData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.totalItems ).toBe( 0 );
        expect( underTest.isNoData ).toBeTruthy();
        expect( underTest.bonusSettingPages ).toEqual( [] );
        expect( underTest.currentPageData ).toEqual( [] );
        expect( underTest.fromItem ).toBe( 1 );
        expect( underTest.toItem ).toBe( 10 );
    } );

    it( 'Method getBonusSettingData SHOULD set correct states WHEN an error occurs', () => {
        // given
        const mockError = { error: { errorMessage: 'Error message' } };
        spyOn( mockBonusService, 'getBonusSettingData' ).and.returnValue( throwError( mockError ) );
        spyOn( mockAlertService, 'showError' );

        // when
        underTest.getBonusSettingData();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'Error message' );
    } );

    it( 'Method handleCheck SHOULD add status to selectedStatuses WHEN checkbox is checked', () => {
        // given
        const event = { checked: true, source: { value: 'active' } } as MatCheckboxChange;

        // when
        underTest.handleCheck( event );

        // then
        expect( underTest.selectedStatuses ).toContain( 'active' );
        expect( underTest.filterForm.get( 'statuses' ).value ).toContain( 'active' );
    } );

    it( 'Method handleCheck SHOULD remove status from selectedStatuses WHEN checkbox is unchecked', () => {
        // given
        underTest.selectedStatuses = ['active'];
        const event = {
            checked: false,
            source: { value: 'active' }
        } as MatCheckboxChange;

        // when
        underTest.handleCheck( event );

        // then
        expect( underTest.selectedStatuses ).not.toContain( 'active' );
        expect( underTest.filterForm.get( 'statuses' ).value ).not.toContain( 'active' );
    } );

    it('Method handleBonusSettingDetails SHOULD handle successful response and call openAddBonusSettingDetails WHEN isAdd is true', () => {
        // given
        const mockResponse: BonusSettingDetails = {
            bonusSettingId: 123,
            bonusType: 'CONVERSION',
            campaignId: 342,
            siteIds: [31232, 3123, 12312, 312, 1323, 12],
            fromDate: '2024-10-16 00:00:00',
            toDate: '2024-10-16 23:59:59',
            paymentBy: 'MERCHANT',
            bonusOn: 'PUBLISHER_REWARD_APPROVED',
            budgetCap: 700000,
            calculationType: 'PERCENTAGE',
            status: true,
            settings: []
        };
        spyOn(mockBonusService, 'getBonusSettingDetails').and.returnValue(of(mockResponse));
        spyOn(mockSharedFunctions, 'sortingBonusSettings').and.returnValue([]);
        spyOn(underTest, 'openAddBonusSettingDetails').and.stub();

        // when
        underTest.handleBonusSettingDetails(123, 'Campaign Name', true);

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.openAddBonusSettingDetails).toHaveBeenCalledWith({
            ...mockResponse,
            campaignName: 'Campaign Name',
            bonusSettingId: 123,
            settings: []
        });
    });

    it('Method handleBonusSettingDetails SHOULD handle successful response and call openBonusSettingDetails WHEN isAdd is false', () => {
        // given
        const mockResponse: BonusSettingDetails = {
            bonusSettingId: 123,
            bonusType: 'CONVERSION',
            campaignId: 342,
            siteIds: [31232, 3123, 12312, 312, 1323, 12],
            fromDate: '2024-10-16 00:00:00',
            toDate: '2024-10-16 23:59:59',
            paymentBy: 'MERCHANT',
            bonusOn: 'PUBLISHER_REWARD_APPROVED',
            budgetCap: 700000,
            calculationType: 'PERCENTAGE',
            status: true,
            settings: []
        };
        spyOn(mockBonusService, 'getBonusSettingDetails').and.returnValue(of(mockResponse));
        spyOn(mockSharedFunctions, 'sortingBonusSettings').and.returnValue([]);

        spyOn(underTest, 'openBonusSettingDetails').and.stub();

        // when
        underTest.handleBonusSettingDetails(123, 'Campaign Name', false);

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.openBonusSettingDetails).toHaveBeenCalledWith({
            ...mockResponse,
            campaignName: 'Campaign Name',
            bonusSettingId: 123,
            settings: []
        });
    });

    it('Method handleBonusSettingDetails SHOULD handle error response and show error message', () => {
        // given
        const mockError = { error: { errorMessage: 'Error message' } };
        spyOn(mockBonusService, 'getBonusSettingDetails').and.returnValue(throwError(mockError));
        spyOn(mockAlertService, 'showError').and.stub();

        // when
        underTest.handleBonusSettingDetails(123, 'Campaign Name', false);

        // then
        expect(underTest.isLoading).toBe(false);
        expect(mockAlertService.showError).toHaveBeenCalledWith('Error message');
    });

    it( 'Method pageChanged SHOULD update currentPageData, fromItem, and toItem correctly WHEN page is changed', () => {
        // given
        underTest.bonusSettingPages = [mockBonusSettingData, mockBonusSettingData];
        const event = { currentPage: 2 };

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.currentPageData ).toEqual( underTest.bonusSettingPages[1] );
        expect( underTest.fromItem ).toBe( 11 );
        expect( underTest.toItem ).toBe( 0 );
    } );

    it( 'Method pageChanged SHOULD update toItem correctly WHEN currentPage is the last page with fewer items', () => {
        // given
        underTest.bonusSettingPages = [mockBonusSettingData, mockBonusSettingData];
        underTest.totalItems = 15;
        const event = { currentPage: 2 };

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.currentPageData ).toEqual( underTest.bonusSettingPages[1] );
        expect( underTest.fromItem ).toBe( 11 );
        expect( underTest.toItem ).toBe( 15 );
    } );

    it( 'Method pageChanged SHOULD handle empty bonusSettingPages correctly', () => {
        // given
        underTest.bonusSettingPages = [];
        const event = { currentPage: 1 };

        // when
        underTest.pageChanged( event );

        // then
        expect( underTest.currentPageData ).toEqual( undefined );
        expect( underTest.fromItem ).toBe( 1 );
        expect( underTest.toItem ).toBe( 0 );
    } );

    it( 'Method handleCreate SHOULD open CreateBonusSettingComponent dialog with correct configuration', () => {
        // given
        const dialogRef = {
            afterClosed: () => of( null )
        };
        mockMatDialog.open = jasmine.createSpy( 'open' ).and.returnValue( dialogRef );

        // when
        underTest.handleCreate();

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( CreateBonusSettingComponent, {
            autoFocus: false,
            width: '920px',
            panelClass: 'flexible-screen-dialog',
            data: null,
            disableClose: true,
            maxHeight: '95vh'
        } );
    } );

    it( 'Method handleCreate SHOULD open BonusDetailsComponent dialog WHEN result is returned from CreateBonusSettingComponent', () => {
        // given
        const mockResult = mockBonusSettingDetails;
        const dialogRef = {
            afterClosed: () => of( mockResult )
        };
        mockMatDialog.open = jasmine.createSpy( 'open' ).and.returnValue( dialogRef );
        spyOn(underTest, 'getBonusSettingData').and.stub();

        // when
        underTest.handleCreate();

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: mockResult,
            disableClose: true
        } );
        expect(underTest.getBonusSettingData).toHaveBeenCalled();
    } );

    it( 'Method handleCreate SHOULD not open BonusDetailsComponent dialog WHEN no result is returned from CreateBonusSettingComponent', () => {
        // given
        const dialogRef = {
            afterClosed: () => of( null )
        };
        mockMatDialog.open = jasmine.createSpy( 'open' ).and.returnValue( dialogRef );

        // when
        underTest.handleCreate();

        // then
        expect( underTest.dialog.open ).not.toHaveBeenCalledWith( BonusDetailsComponent, jasmine.any( Object ) );
    } );

    it( 'Method openBonusSettingDetails SHOULD open BonusDetailsComponent dialog with correct configuration', () => {
        // given
        const mockAfterClosed = jasmine.createSpy('afterClosed').and.returnValue(of(true));
        const mockDialogRef = { afterClosed: mockAfterClosed };
        mockMatDialog.open = jasmine.createSpy('open').and.returnValue(mockDialogRef);
        spyOn(underTest, 'getBonusSettingData').and.stub();

        // when
        underTest.openBonusSettingDetails( mockBonusSettingDetails );

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: mockBonusSettingDetails,
            disableClose: true
        } );
        expect(mockAfterClosed).toHaveBeenCalled();
        expect(underTest.conditions.campaignId).toBe(mockBonusSettingDetails.campaignId);
        expect(underTest.conditions.bonusType).toBe(mockBonusSettingDetails.bonusType);
        expect(underTest.getBonusSettingData).toHaveBeenCalled();
    } );

    it( 'Method openBonusSettingDetails SHOULD handle null bonusSettingDetails correctly', () => {
        // given
        const mockAfterClosed = jasmine.createSpy('afterClosed').and.returnValue(of(false));
        const mockDialogRef = { afterClosed: mockAfterClosed };
        mockMatDialog.open = jasmine.createSpy('open').and.returnValue(mockDialogRef);
        spyOn(underTest, 'getBonusSettingData').and.stub();

        // when
        underTest.openBonusSettingDetails( null );

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: null,
            disableClose: true
        } );
        expect(mockAfterClosed).toHaveBeenCalled();
        expect(underTest.getBonusSettingData).not.toHaveBeenCalled();
    } );

    it( 'Method openAddBonusSettingDetails SHOULD open AddBonusSettingDetailsComponent dialog with correct configuration', () => {
        // given
        mockMatDialog.open = jasmine.createSpy( 'open' );

        // when
        underTest.openAddBonusSettingDetails( mockBonusSettingDetails );

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( AddBonusSettingDetailsComponent, {
            autoFocus: false,
            width: '920px',
            panelClass: 'flexible-screen-dialog',
            data: mockBonusSettingDetails,
            disableClose: true
        } );
    } );

    it( 'Method openAddBonusSettingDetails SHOULD handle null bonusSettingDetails correctly', () => {
        // given
        mockMatDialog.open = jasmine.createSpy( 'open' );

        // when
        underTest.openAddBonusSettingDetails( null );

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( AddBonusSettingDetailsComponent, {
            autoFocus: false,
            width: '920px',
            panelClass: 'flexible-screen-dialog',
            data: null,
            disableClose: true
        } );
    } );

    it( 'Method getBonusSettingDataDetails SHOULD set correct states and open dialog WHEN data is retrieved successfully', () => {
        // given
        const bonusSettingDetails = new BonusSettingDetails();
        const dialogRef = {
            afterClosed: () => of( null )
        };
        mockMatDialog.open = jasmine.createSpy( 'open' ).and.returnValue( dialogRef );

        // when
        underTest.openBonusSettingDetails( bonusSettingDetails );

        // then
        expect( underTest.dialog.open ).toHaveBeenCalledWith( BonusDetailsComponent, {
            autoFocus: false,
            width: '920px',
            data: bonusSettingDetails,
            disableClose: true
        } );
    } );
} );

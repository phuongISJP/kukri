import { inject, TestBed } from '@angular/core/testing';
import {
    CUSTOM_RANGE,
    DateRangePickerService,
    DeviceService,
    InvoiceSearchComponent,
    InvoiceSearchMobileDialogComponent,
    MomentService,
    SearchInvoiceEvent
} from '../../../../app';
import { MatDialog } from '@angular/material/dialog';
import { FormControl, FormGroup } from '@angular/forms';
import { of } from 'rxjs';
import {
    RadioButtonItem
} from '../../../../app/shared/models/common/radio-button-item.model';

class MockMatDialog {
    open() {
    }
}

class MockDeviceService {
    isMobile$ = of( true );
}

class MockMomentService {
    formatMonth( date: string ): string {
        return date;
    }
}

class MockDateRangePickerService {
    reportRanges = {
        'Last 12 Months': [
            '2023-10-31T17:00:00.000Z',
            '2024-10-31T16:59:59.999Z'
        ],
        'This Year': [
            '2023-12-31T17:00:00.000Z',
            '2024-12-31T16:59:59.999Z'
        ],
        'Last Year': [
            '2022-12-31T17:00:00.000Z',
            '2023-12-31T16:59:59.999Z'
        ]
    };
    generateMonthRangePickerOptions = () => {
    };
}

describe( 'InvoiceSearchComponent Test', () => {
    let underTest: InvoiceSearchComponent;
    const mockDeviceService = new MockDeviceService();
    const mockMatDialog = new MockMatDialog();
    const mockMomentService = new MockMomentService();
    const mockDateRangePickerService = new MockDateRangePickerService();


    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        } );
    } );

    beforeEach( inject( [
            DeviceService, MatDialog, DateRangePickerService, MomentService],
        ( deviceService: DeviceService,
          dialog: MatDialog,
          dateRangePickerService: DateRangePickerService,
          momentService: MomentService ) => {
            underTest = new InvoiceSearchComponent( deviceService, dialog, dateRangePickerService, momentService );
            underTest.invoiceSearchForm = new FormGroup( {
                invoiceNumber: new FormControl( '' ),
                fromDate: new FormControl( '' ),
                toDate: new FormControl( '' ),
            } );
            underTest.dateRangeValues = {
                'Last 12 Months': [
                    '2023-10-31T17:00:00.000Z',
                    '2024-10-31T16:59:59.999Z'
                ],
                'This Year': [
                    '2023-12-31T17:00:00.000Z',
                    '2024-12-31T16:59:59.999Z'
                ],
                'Last Year': [
                    '2022-12-31T17:00:00.000Z',
                    '2023-12-31T16:59:59.999Z'
                ]
            };
            underTest.dateRangePickerInput = {
                nativeElement: {
                    click: () => {
                    }
                }
            };
            underTest.selectedRange = new RadioButtonItem( 'test', {
                fromDate: '',
                toDate: ''
            }, false );
        } ) );

    it( 'Method ngOnInit SHOULD initialize the form and month range picker', () => {
        // given
        spyOn( underTest, 'initForm' ).and.callThrough();
        spyOn( underTest, 'initMonthRangePicker' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initForm ).toHaveBeenCalled();
        expect( underTest.initMonthRangePicker ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD set isMobile to true WHEN deviceService emits true', () => {
        // given
        spyOn( mockDeviceService.isMobile$, 'subscribe' ).and.callFake( callback => callback( true ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isMobile ).toBeTruthy();
    } );

    it( 'Method ngOnInit SHOULD set isMobile to false WHEN deviceService emits false', () => {
        // given
        spyOn( mockDeviceService.isMobile$, 'subscribe' ).and.callFake( callback => callback( false ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isMobile ).toBeFalsy();
    } );

    it( 'Method ngOnDestroy SHOULD unsubscribe isMobileSubscription WHEN it is defined', () => {
        // given
        underTest.isMobileSubscription = jasmine.createSpyObj( 'Subscription', ['unsubscribe'] );

        // when
        underTest.ngOnDestroy();

        // then
        expect( underTest.isMobileSubscription.unsubscribe ).toHaveBeenCalled();
    } );

    it( 'Method ngOnDestroy SHOULD not throw error WHEN isMobileSubscription is undefined', () => {
        // when
        underTest.isMobileSubscription = undefined;

        // then
        expect( () => underTest.ngOnDestroy() ).not.toThrow();
    } );

    it( 'Method initForm SHOULD initialize invoiceSearchForm with empty controls', () => {
        // when
        underTest.initForm();

        // then
        expect( underTest.invoiceSearchForm.get( 'invoiceNumber' ).value ).toBe( '' );
        expect( underTest.invoiceSearchForm.get( 'fromDate' ).value ).toBe( '' );
        expect( underTest.invoiceSearchForm.get( 'toDate' ).value ).toBe( '' );
    } );

    it( 'Method initForm SHOULD create FormControls for invoiceNumber, fromDate, and toDate', () => {
        // when
        underTest.initForm();

        // then
        expect( underTest.invoiceSearchForm.contains( 'invoiceNumber' ) ).toBeTruthy();
        expect( underTest.invoiceSearchForm.contains( 'fromDate' ) ).toBeTruthy();
        expect( underTest.invoiceSearchForm.contains( 'toDate' ) ).toBeTruthy();
    } );

    it( 'Method initMonthRangePicker SHOULD set default date range WHEN fromDate and toDate are not provided', () => {
        // given
        underTest.fromDate = undefined;
        underTest.toDate = undefined;

        // when
        underTest.initMonthRangePicker();

        // then
        expect( underTest.selectedRange.value.fromDate ).toBe( '2023-10-31T17:00:00.000Z' );
        expect( underTest.selectedRange.value.toDate ).toBe( '2024-10-31T16:59:59.999Z' );
        expect( underTest.invoiceSearchForm.get( 'fromDate' ).value ).toBe( '2023-10-31T17:00:00.000Z' );
        expect( underTest.invoiceSearchForm.get( 'toDate' ).value ).toBe( '2024-10-31T16:59:59.999Z' );
    } );

    it( 'Method initMonthRangePicker SHOULD set provided date range WHEN fromDate and toDate are provided', () => {
        // given
        underTest.fromDate = '2023-01-01T00:00:00.000Z';
        underTest.toDate = '2023-12-31T23:59:59.999Z';

        // when
        underTest.initMonthRangePicker();

        // then
        expect( underTest.selectedRange.value.fromDate ).toBe( '2023-01-01T00:00:00.000Z' );
        expect( underTest.selectedRange.value.toDate ).toBe( '2023-12-31T23:59:59.999Z' );
        expect( underTest.invoiceSearchForm.get( 'fromDate' ).value ).toBe( '2023-01-01T00:00:00.000Z' );
        expect( underTest.invoiceSearchForm.get( 'toDate' ).value ).toBe( '2023-12-31T23:59:59.999Z' );
    } );

    it( 'Method onMonthRangeSelected SHOULD set fromDate and toDate correctly WHEN valid momentRange is provided', () => {
        // given
        const momentRange = {
            start: '2023-01-01T00:00:00.000Z',
            end: '2023-12-31T23:59:59.999Z'
        };
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( date => date );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.fromDate ).toBe( '2023-01-01T00:00:00.000Z' );
        expect( underTest.toDate ).toBe( '2023-12-31T23:59:59.999Z' );
    } );

    it( 'Method onMonthRangeSelected SHOULD update form controls with fromDate and toDate', () => {
        // given
        const momentRange = {
            start: '2023-01-01T00:00:00.000Z',
            end: '2023-12-31T23:59:59.999Z'
        };
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( date => date );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.fromDateControl.value ).toBe( '2023-01-01T00:00:00.000Z' );
        expect( underTest.toDateControl.value ).toBe( '2023-12-31T23:59:59.999Z' );
    } );

    it( 'Method onMonthRangeSelected SHOULD set selectedRange correctly WHEN matching date range is found', () => {
        // given
        const momentRange = {
            start: '2023-10-31T17:00:00.000Z',
            end: '2024-10-31T16:59:59.999Z'
        };
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( ( date: any ) => date );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.selectedRange.value ).toEqual( {
            fromDate: '2023-10-31T17:00:00.000Z',
            toDate: '2024-10-31T16:59:59.999Z'
        } );
        expect( underTest.selectedRange.name ).toBe( 'Last 12 Months' );
        expect( underTest.selectedRange.checked ).toBeTruthy();
    } );

    it( 'Method onMonthRangeSelected SHOULD set selectedRange to CUSTOM_RANGE WHEN no matching date range is found', () => {
        // given
        const momentRange = {
            start: '2025-01-01T00:00:00.000Z',
            end: '2025-12-31T23:59:59.999Z'
        };
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( date => date );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.selectedRange.value ).toEqual( {
            fromDate: '2025-01-01T00:00:00.000Z',
            toDate: '2025-12-31T23:59:59.999Z'
        } );
        expect( underTest.selectedRange.name ).toBe( CUSTOM_RANGE );
        expect( underTest.selectedRange.checked ).toBeTruthy();
    } );

    it( 'Method onMonthRangeSelected SHOULD mark invoiceSearchForm as dirty', () => {
        // given
        const momentRange = {
            start: '2023-01-01T00:00:00.000Z',
            end: '2023-12-31T23:59:59.999Z'
        };
        spyOn( mockMomentService, 'formatMonth' ).and.callFake( date => date );

        // when
        underTest.onMonthRangeSelected( momentRange );

        // then
        expect( underTest.invoiceSearchForm.dirty ).toBeTruthy();
    } );

    it( 'Method showDatePicker SHOULD open mobile date picker WHEN isMobile is true', () => {
        // given
        spyOn( underTest, 'openMobileDatePicker' ).and.stub();
        underTest.isMobile = true;
        spyOn( mockMatDialog, 'open' ).and.stub();

        // when
        underTest.showDatePicker();

        // then
        expect( underTest.openMobileDatePicker ).toHaveBeenCalled();
    } );

    it( 'Method showDatePicker SHOULD add invoice-date-picker class to dateRangePicker WHEN isMobile is false', () => {
        // given
        const mockElement = {
            getElementsByClassName: jasmine.createSpy( 'getElementsByClassName' ).and.returnValue( [{
                classList: {
                    add: jasmine.createSpy( 'add' )
                }
            }] )
        };
        spyOn( document, 'getElementById' ).and.returnValue( mockElement );
        spyOn( underTest.dateRangePickerInput.nativeElement, 'click' ).and.stub();
        underTest.isMobile = false;

        // when
        underTest.showDatePicker();

        // then
        expect( mockElement.getElementsByClassName ).toHaveBeenCalledWith( 'daterangepicker' );
        expect( mockElement.getElementsByClassName()[0].classList.add ).toHaveBeenCalledWith( 'invoice-date-picker' );
        expect( underTest.dateRangePickerInput.nativeElement.click ).toHaveBeenCalled();
    } );

    it( 'Method openMobileDatePicker SHOULD open dialog with correct configuration', () => {
        // given
        const dialogRefSpyObj = jasmine.createSpyObj( { afterClosed: of() } );
        spyOn( mockMatDialog, 'open' ).and.returnValue( dialogRefSpyObj );

        // when
        underTest.openMobileDatePicker();

        // then
        expect( mockMatDialog.open ).toHaveBeenCalledWith( InvoiceSearchMobileDialogComponent, {
            data: underTest.selectedRange,
            width: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            position: { bottom: '0px' },
            autoFocus: false,
            disableClose: true,
        } );
    } );

    it( 'Method openMobileDatePicker SHOULD update selectedRange and form controls WHEN dialog is closed with result', () => {
        // given
        const result = new RadioButtonItem( 'test', {
            fromDate: '2023-01-01T00:00:00.000Z',
            toDate: '2023-12-31T23:59:59.999Z'
        }, true );
        spyOn( mockMatDialog, 'open' ).and.returnValue( {
            afterClosed: () => of( result )
        } );
        spyOn( underTest, 'submitSearchData' ).and.callThrough();

        // given
        underTest.openMobileDatePicker();

        // then
        expect( underTest.selectedRange ).toBe( result );
        expect( underTest.fromDateControl.value ).toBe( '2023-01-01T00:00:00.000Z' );
        expect( underTest.toDateControl.value ).toBe( '2023-12-31T23:59:59.999Z' );
        expect( underTest.submitSearchData ).toHaveBeenCalled();
    } );

    it( 'Method openMobileDatePicker SHOULD not update selectedRange and form controls WHEN dialog is closed without result', () => {
        // given
        const expectedValue = new RadioButtonItem( 'test', { fromDate: '', toDate: '' }, false );
        spyOn( mockMatDialog, 'open' ).and.returnValue( {
            afterClosed: () => of( null )
        } );
        spyOn( underTest, 'submitSearchData' ).and.callThrough();

        // given
        underTest.openMobileDatePicker();

        // then
        expect( underTest.selectedRange ).toEqual( expectedValue );
        expect( underTest.fromDateControl.value ).toBe( '' );
        expect( underTest.toDateControl.value ).toBe( '' );
        expect( underTest.submitSearchData ).not.toHaveBeenCalled();
    } );

    it( 'Method submitSearchData SHOULD emit search condition with correct values', () => {
        // given
        spyOn( underTest.submitSearchCondition, 'emit' );
        underTest.invoiceSearchForm.patchValue( {
            invoiceNumber: '12345',
            fromDate: '2023-01-01T00:00:00.000Z',
            toDate: '2023-12-31T23:59:59.999Z'
        } );
        underTest.selectedRange.value = {
            fromDate: '2023-01-01T00:00:00.000Z',
            toDate: '2023-12-31T23:59:59.999Z'
        };

        // when
        underTest.submitSearchData();

        // then
        expect( underTest.submitSearchCondition.emit ).toHaveBeenCalledWith( new SearchInvoiceEvent(
            '12345',
            '2023-01-01T00:00:00.000Z',
            '2023-12-31T23:59:59.999Z'
        ) );
    } );
} );

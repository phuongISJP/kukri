import {
    DateRangePickerService,
    InvoiceSearchMobileDialogComponent,
    reportRangeLabels
} from '../../../../../app';
import {
    RadioButtonItem
} from '../../../../../app/shared/models/common/radio-button-item.model';
import { inject, TestBed } from '@angular/core/testing';
import { MatRadioChange } from '@angular/material/radio';
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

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

    generateMobileDateRangePickerOptions() {
    }
}

class MockMatDialogRef {
    close() {
    }
}

describe( 'InvoiceSearchMobileDialogComponent Test', () => {
    let underTest: InvoiceSearchMobileDialogComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockData = new RadioButtonItem( 'test', null, false );
    const mockMatDialogRef = new MockMatDialogRef();


    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            ]
        } );
    } );

    beforeEach( inject( [MAT_DIALOG_DATA, MatDialogRef, DateRangePickerService],
        (
            data: RadioButtonItem,
            dialogRef: MatDialogRef<InvoiceSearchMobileDialogComponent>,
            dateRangePickerService: DateRangePickerService,
        ) => {
            underTest = new InvoiceSearchMobileDialogComponent( data, dialogRef, dateRangePickerService );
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
            underTest.data = mockData;
        } ) );

    it( 'Method ngOnInit SHOULD initialize items for selector, form, and date range picker', () => {
        // given
        spyOn( underTest, 'initItemsForSelector' ).and.stub();
        spyOn( underTest, 'initForm' ).and.stub();
        spyOn( underTest, 'initDateRangePickerForCustomPeriod' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initItemsForSelector ).toHaveBeenCalled();
        expect( underTest.initForm ).toHaveBeenCalled();
        expect( underTest.initDateRangePickerForCustomPeriod ).toHaveBeenCalled();
    } );

    it( 'Method initItemsForSelector SHOULD populate itemsForSelector with date range values and custom period item', () => {
        // given
        spyOn( underTest, 'updateCheckedItems' ).and.stub();

        // when
        underTest.initItemsForSelector();

        // then
        expect( underTest.itemsForSelector.length ).toBe( Object.keys( underTest.dateRangeValues ).length + 1 );
        expect( underTest.itemsForSelector ).toContain( jasmine.objectContaining( { name: 'Last 12 Months' } ) );
        expect( underTest.itemsForSelector ).toContain( jasmine.objectContaining( { name: 'This Year' } ) );
        expect( underTest.itemsForSelector ).toContain( jasmine.objectContaining( { name: 'Last Year' } ) );
        expect( underTest.itemsForSelector ).toContain( underTest.customPeriodItem );
    } );

    it( 'Method initItemsForSelector SHOULD set selectedItem based on data', () => {
        // given
        underTest.data = new RadioButtonItem( 'This Year', null, false );

        // when
        underTest.initItemsForSelector();

        // then
        expect( underTest.selectedItem.name ).toBe( 'This Year' );
    } );

    it( 'Method initForm SHOULD initialize invoiceSearchForm with correct period', () => {
        // when
        underTest.initForm();

        // then
        expect( underTest.invoiceSearchForm.get( 'period' ).value ).toBe( underTest.data.name );
    } );

    it( 'Method initDateRangePickerForCustomPeriod SHOULD set dateRangePicker with default values WHEN data.value is undefined', () => {
        // given
        const fromDate = '2023-10-31T17:00:00.000Z';
        const toDate = '2024-10-31T16:59:59.999Z';
        spyOn( mockDateRangePickerService, 'generateMobileDateRangePickerOptions' ).and.callThrough();
        underTest.data.value = undefined;

        // when
        underTest.initDateRangePickerForCustomPeriod();

        // then
        expect( underTest.selectedItem.value.fromDate ).toBe( underTest.dateRangeValues[reportRangeLabels[0]][0] );
        expect( underTest.selectedItem.value.toDate ).toBe( underTest.dateRangeValues[reportRangeLabels[0]][1] );
        expect( mockDateRangePickerService.generateMobileDateRangePickerOptions ).toHaveBeenCalledWith(
            fromDate, toDate, 'mobile-single-calendar'
        );
    } );

    it( 'Method initDateRangePickerForCustomPeriod SHOULD set dateRangePicker with data values WHEN data.value is defined', () => {
        // given
        const fromDate = '2023-01-01T00:00:00.000Z';
        const toDate = '2023-12-31T23:59:59.999Z';
        underTest.data.value = { fromDate, toDate };
        spyOn( mockDateRangePickerService, 'generateMobileDateRangePickerOptions' ).and.stub();

        // when
        underTest.initDateRangePickerForCustomPeriod();

        // then
        expect( mockDateRangePickerService.generateMobileDateRangePickerOptions ).toHaveBeenCalledWith(
            fromDate, toDate, 'mobile-single-calendar'
        );
        expect( underTest.selectedItem.value.fromDate ).toBe( fromDate );
        expect( underTest.selectedItem.value.toDate ).toBe( toDate );
    } );

    it( 'Method onClose SHOULD close the dialog', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.onClose();

        // then
        expect( underTest.dialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method onPeriodChanged SHOULD set selectedItem and update checked items', () => {
        // given
        const event = { value: new RadioButtonItem( 'This Year', null, false ) } as MatRadioChange;
        spyOn( underTest, 'updateCheckedItems' ).and.stub();

        // when
        underTest.onPeriodChanged( event );

        // then
        expect( underTest.selectedItem ).toBe( event.value );
        expect( event.value.checked ).toBeTruthy();
        expect( underTest.updateCheckedItems ).toHaveBeenCalled();
    } );

    it( 'Method handleSearch SHOULD close the dialog with selectedItem', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );
        underTest.selectedItem = new RadioButtonItem( 'This Year', {
            fromDate: '2023-01-01T00:00:00.000Z',
            toDate: '2023-12-31T23:59:59.999Z'
        }, true );

        // when
        underTest.handleSearch();

        // then
        expect( underTest.dialogRef.close ).toHaveBeenCalledWith( underTest.selectedItem );
    } );

    it( 'Method onDateRangeSelected SHOULD set customPeriodItem value and selectedItem', () => {
        // given
        const momentRange = {
            start: '2023-01-01T00:00:00.000Z',
            end: '2023-12-31T23:59:59.999Z'
        };

        // when
        underTest.onDateRangeSelected( momentRange );

        // then
        expect( underTest.customPeriodItem.value.fromDate ).toBe( momentRange.start );
        expect( underTest.customPeriodItem.value.toDate ).toBe( momentRange.end );
        expect( underTest.selectedItem ).toBe( underTest.customPeriodItem );
    } );

    it( 'Method updateCheckedItems SHOULD mark the selected item as checked', () => {
        // given
        underTest.itemsForSelector = [
            new RadioButtonItem( 'This Year', null, false ),
            new RadioButtonItem( 'Last Year', null, false ),
            new RadioButtonItem( 'Last 12 Months', null, false )
        ];
        underTest.selectedItem = new RadioButtonItem( 'This Year', null, false );
        underTest.selectedItem = underTest.itemsForSelector[0];

        // when
        underTest.updateCheckedItems();

        // then
        expect( underTest.itemsForSelector[0].checked ).toBeTruthy();
    } );

    it( 'Method updateCheckedItems SHOULD uncheck all other items', () => {
        // given
        underTest.selectedItem = underTest.itemsForSelector[0];

        // when
        underTest.updateCheckedItems();

        // then
        for ( let i = 1; i < underTest.itemsForSelector.length; i++ ) {
            expect( underTest.itemsForSelector[i].checked ).toBeFalsy();
        }
    } );

    it( 'Method updateCheckedItems SHOULD handle empty itemsForSelector', () => {
        // given
        underTest.itemsForSelector = [];

        // when
        underTest.updateCheckedItems();

        // then
        expect( underTest.itemsForSelector.length ).toBe( 0 );
    } );

} );

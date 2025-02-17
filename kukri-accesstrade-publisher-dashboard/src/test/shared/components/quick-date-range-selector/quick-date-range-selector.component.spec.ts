import { inject, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import {
    DeviceService,
    Item,
    QuickDateRangeMobileDialogComponent,
    QuickDateRangeSelectorComponent,
} from '../../../../app';
import { ChangeDetectorRef } from '@angular/core';

class MockMatDialog {
    open() {
        return null;
    }
}

class MockDeviceService {
}

class MockChangeDetectorRef {
    detectChanges() {
    }
}

describe( 'QuickDateRangeSelectorComponent Test', () => {
    let underTest: QuickDateRangeSelectorComponent;
    const mockMatDialog = new MockMatDialog();
    const mockDeviceService = new MockDeviceService();
    const mockChangeDetectorRef = new MockChangeDetectorRef();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef },
            ]
        } );
    } );
    beforeEach(
        inject( [
                MatDialog,
                DeviceService,
                ChangeDetectorRef
            ], (
                dialog: MatDialog,
                deviceService: DeviceService,
                cdr: ChangeDetectorRef,
            ) => {
                underTest = new QuickDateRangeSelectorComponent( dialog, deviceService, cdr );
            },
        ) );
    it( 'Method openMobileDateRangeSelector SHOULD open the dialog with correct config WHEN called', () => {
        // given
        underTest.mobilePopupHeight = '300px';
        const dialogRef = jasmine.createSpyObj( 'MatDialogRef', ['afterClosed'] );
        dialogRef.afterClosed.and.returnValue( { subscribe: jasmine.createSpy() } );
        spyOn( mockMatDialog, 'open' ).and.returnValue( dialogRef );
        underTest.selectList = [new Item( 'Label1', 'Value1' ), new Item( 'Label2', 'Value2' )];
        underTest.initPeriod = 'Value1';
        const data = {
            items: underTest.selectList,
            selectedItem: underTest.selectList[0],
        };
        const config = {
            data,
            width: '100%',
            maxWidth: '100%',
            height: underTest.mobilePopupHeight,
            position: {
                bottom: '0px',
            },
            panelClass: 'quick-date-range-mobile-dialog',
        };
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.openMobileDateRangeSelector();

        // then
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
        expect( mockMatDialog.open ).toHaveBeenCalledWith( QuickDateRangeMobileDialogComponent, config );
    } );

    it( 'Method openMobileDateRangeSelector SHOULD emit periodChange WHEN dialog is closed with a period', () => {
        // given
        const dialogRef = jasmine.createSpyObj( 'MatDialogRef', ['afterClosed'] );
        dialogRef.afterClosed.and.returnValue( { subscribe: ( callback: ( period: string ) => void ) => callback( 'NewPeriod' ) } );
        spyOn( mockMatDialog, 'open' ).and.returnValue( dialogRef );
        spyOn( underTest.periodChange, 'emit' ).and.callThrough();

        // when
        underTest.openMobileDateRangeSelector();

        // then
        expect( underTest.periodChange.emit ).toHaveBeenCalledWith( 'NewPeriod' );
    } );

    it( 'Method openMobileDateRangeSelector SHOULD NOT emit periodChange WHEN dialog is closed without a period', () => {
        // given
        const dialogRef = jasmine.createSpyObj( 'MatDialogRef', ['afterClosed'] );
        dialogRef.afterClosed.and.returnValue( { subscribe: ( callback: ( period: string ) => void ) => callback( null ) } );
        spyOn( mockMatDialog, 'open' ).and.returnValue( dialogRef );
        spyOn( underTest.periodChange, 'emit' ).and.stub();
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.openMobileDateRangeSelector();

        // then
        expect( underTest.periodChange.emit ).not.toHaveBeenCalled();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method onSelect SHOULD emit periodChange WHEN called', () => {
        // given
        spyOn( underTest.periodChange, 'emit' );
        const event = { value: 'SelectedPeriod' };

        // when
        underTest.onSelect( event );

        // then
        expect( underTest.periodChange.emit ).toHaveBeenCalledWith( 'SelectedPeriod' );
    } );
} );

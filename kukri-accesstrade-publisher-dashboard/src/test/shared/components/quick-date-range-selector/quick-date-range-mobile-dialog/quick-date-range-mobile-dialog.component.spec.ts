import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Item, QuickDateRangeMobileDialogComponent } from '../../../../../app';
import { QuickDateRangeMobileDialogModule } from '../../../../../app/shared/modules';

class MockMatDialogRef {
    close() {
    }
}

describe( 'QuickDateRangeMobileDialogComponent Test', () => {
    let underTest: QuickDateRangeMobileDialogComponent;
    const mockMatDialogRef = new MockMatDialogRef();
    const mockData = {
        items: [new Item( 'Item1', 1 ), new Item( 'Item2', 2 )],
        selectedItem: new Item( 'Item1', 1 )
    };

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockData },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
            ]
        } );
    } );
    beforeEach(
        inject( [
                MAT_DIALOG_DATA,
                MatDialogRef,
            ], (
                data: any,
                dialogRef: MatDialogRef<QuickDateRangeMobileDialogModule>,
            ) => {
                underTest = new QuickDateRangeMobileDialogComponent( data, dialogRef );
            },
        ) );
    it( 'Method ngOnInit SHOULD initialize itemsForSelector and selectedItem WHEN component initial', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.itemsForSelector ).toEqual( mockData.items );
        expect( underTest.selectedItem ).toEqual( mockData.selectedItem );
    } );

    it( 'Method onClose SHOULD close the dialog WHEN called', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.onClose();

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalled();
    } );

    it( 'Method onPeriodChanged SHOULD close the dialog with the event value WHEN called', () => {
        // given
        const event = new Item( 'Item1', 1 );
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.onPeriodChanged( event );

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalledWith( event.value );
    } );
} );

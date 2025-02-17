import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { Item, SingleItemSearchMobileDialogComponent, } from '../../../../app';
import { SingleItemSearchDialogData } from '../../../../app/shared/models/single-item-search.model';

export class MockMatDialogRef {
    close(): void {
    }
}

describe( 'SingleItemSearchMobileDialogComponent Test', () => {
    let underTest: SingleItemSearchMobileDialogComponent;
    const mockDialogData = {
        items: [new Item( 'Item 1', '1' ), new Item( 'Item 2', '2' )],
    };
    const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
            ]
        } );
    } );
    beforeEach(
        inject( [MAT_DIALOG_DATA, MatDialogRef], (
                data: SingleItemSearchDialogData,
                dialogRef: MatDialogRef<SingleItemSearchMobileDialogComponent>,
            ) => {
                dialogRef.close = jasmine.createSpy( 'close' );
                underTest = new SingleItemSearchMobileDialogComponent( data, dialogRef );
            },
        ) );

    it( 'Method ngOnInit SHOULD initialize filteredItems with data items and set selectedItem', () => {
        // given
        underTest.data = {
            isShowSearchBox: false,
            label: '',
            placeHolder: '',
            items: [new Item( 'Item 1', '1' ), new Item( 'Item 2', '2' )],
            selectedItem: new Item( 'Item 1', '1' )
        };

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.filteredItems ).toEqual( underTest.data.items );
        expect( underTest.selectedItem ).toEqual( new Item( 'Item 1', '1' ) );
    } );

    it( 'Method ngOnInit SHOULD mark the selected item as checked', () => {
        // given
        underTest.data = {
            isShowSearchBox: false,
            label: '',
            placeHolder: '',
            items: [new Item( 'Item 1', '1' ), new Item( 'Item 2', '2' )],
            selectedItem: new Item( 'Item 1', '1' )
        };

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.filteredItems ).toEqual( underTest.data.items );
        expect( underTest.filteredItems[0].checked ).toBeTruthy();
        expect( underTest.filteredItems[1].checked ).toBeFalsy();
    } );

    it( 'Method ngOnInit SHOULD not mark any item as checked if no selectedItem', () => {
        // given
        underTest.data = {
            isShowSearchBox: false,
            label: '',
            placeHolder: '',
            items: [new Item( 'Item 1', '1' ), new Item( 'Item 2', '2' )],
            selectedItem: undefined
        };

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.filteredItems ).toEqual( underTest.data.items );
        expect( underTest.filteredItems[0].checked ).toBeUndefined();
        expect( underTest.filteredItems[1].checked ).toBeUndefined();
    } );

    it( 'Method onClose SHOULD close dialog with selected item on close', () => {
        // given
        underTest.selectedItem = new Item( 'Item 1', '1' );

        // when
        underTest.onClose();

        // then
        expect( mockMatDialogRef.close ).toHaveBeenCalledWith( new Item( 'Item 1', '1' ) );
    } );

    it( 'Method keywordSearch SHOULD filter items based on keyword', () => {
        // given
        underTest.filteredItems = mockDialogData.items;
        underTest.keyword = 'Item 1';

        // when
        underTest.keywordSearch();

        // then
        expect( underTest.filteredItems ).toEqual( [new Item( 'Item 1', '1' )] );
    } );

    it( 'Method keywordSearch SHOULD reset filteredItems if keyword is empty', () => {
        // given
        underTest.keyword = '';

        // when
        underTest.keywordSearch();

        // then
        expect( underTest.filteredItems ).toEqual( mockDialogData.items );
    } );

    it( 'Method change SHOULD update selectedItem on change', () => {
        // given
        const item = { name: 'Item 2', value: '2', checked: false };

        // when
        underTest.change( item );

        // then
        expect( underTest.selectedItem ).toBe( item );
        expect( mockMatDialogRef.close ).toHaveBeenCalledWith( item );
    } );
} );

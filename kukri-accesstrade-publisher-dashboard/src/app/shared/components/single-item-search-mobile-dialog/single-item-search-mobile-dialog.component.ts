import { Component, Inject, OnInit } from '@angular/core';
import { Item } from '../../index';
import { SingleItemSearchDialogData } from '../../models/single-item-search.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component( {
    selector: 'app-single-item-search-mobile-dialog',
    templateUrl: './single-item-search-mobile-dialog.component.html',
    styleUrls: ['./single-item-search-mobile-dialog.component.scss']
} )
export class SingleItemSearchMobileDialogComponent implements OnInit {

    selectedItem: Item;
    filteredItems: Item[];
    keyword: string;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: SingleItemSearchDialogData,
        public dialogRef: MatDialogRef<SingleItemSearchMobileDialogComponent>,
    ) {
    }

    ngOnInit() {
        this.filteredItems = this.data.items;
        this.selectedItem = this.data.selectedItem;
        if ( this.selectedItem ) {
            this.filteredItems.forEach( item => {
                item.checked = item.value === this.selectedItem.value;
            } );
        }
    }

    onClose() {
        this.dialogRef.close( this.selectedItem );
    }

    keywordSearch() {
        if ( !this.keyword ) {
            this.filteredItems = this.data.items;
            return;
        }
        this.filteredItems = this.data.items.filter( item => item.name.toLowerCase().includes( this.keyword.toLowerCase() ) );
    }

    change( item: Item ) {
        this.selectedItem = item;
        this.dialogRef.close( this.selectedItem );
    }
}

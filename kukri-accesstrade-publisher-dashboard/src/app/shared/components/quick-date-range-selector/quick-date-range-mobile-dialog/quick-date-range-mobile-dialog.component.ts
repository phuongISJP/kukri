import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { QuickDateRangeMobileDialogModule } from '../../../modules';
import { Item } from '../../../models';

@Component( {
    selector: 'quick-date-range-mobile-dialog',
    templateUrl: './quick-date-range-mobile-dialog.component.html',
    styleUrls: ['./quick-date-range-mobile-dialog.component.scss']
} )
export class QuickDateRangeMobileDialogComponent implements OnInit {
    selectedItem: Item;
    itemsForSelector: Item[] = [];

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: any,
        public dialogRef: MatDialogRef<QuickDateRangeMobileDialogModule>,
    ) {
    }

    ngOnInit() {
        this.itemsForSelector = this.data.items;
        this.selectedItem = this.data.selectedItem;
    }

    onClose() {
        this.dialogRef.close();
    }

    onPeriodChanged( $event: Item ) {
        this.dialogRef.close( $event.value );
    }
}

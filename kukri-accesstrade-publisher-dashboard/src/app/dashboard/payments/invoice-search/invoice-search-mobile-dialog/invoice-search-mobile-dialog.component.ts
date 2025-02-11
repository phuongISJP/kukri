import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    CUSTOM_RANGE,
    DateRangePickerService,
    reportRangeLabels
} from '../../../../shared';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import {
    RadioButtonItem
} from '../../../../shared/models/common/radio-button-item.model';
import { MatRadioChange } from "@angular/material/radio";

@Component( {
    selector: 'app-invoice-search-mobile-dialog',
    templateUrl: './invoice-search-mobile-dialog.component.html',
    styleUrls: ['./invoice-search-mobile-dialog.component.scss'],
} )
export class InvoiceSearchMobileDialogComponent implements OnInit {
    dateRangeValues = this.dateRangePickerService.reportRanges;
    selectedItem: RadioButtonItem = new RadioButtonItem( reportRangeLabels[0], null, false );
    itemsForSelector: RadioButtonItem[] = [];
    invoiceSearchForm: UntypedFormGroup;
    customPeriodItem = new RadioButtonItem( CUSTOM_RANGE, {
        fromDate: this.dateRangeValues[reportRangeLabels[0]][0],
        toDate: this.dateRangeValues[reportRangeLabels[0]][1]
    }, false );
    dateRangePicker: any;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: RadioButtonItem,
        public dialogRef: MatDialogRef<InvoiceSearchMobileDialogComponent>,
        private readonly dateRangePickerService: DateRangePickerService,
    ) {
    }


    ngOnInit(): void {
        this.initItemsForSelector();
        this.initForm();
        this.initDateRangePickerForCustomPeriod();
    }

    initItemsForSelector() {
        this.itemsForSelector = Object.keys( this.dateRangeValues ).map( key => {
            const value = {
                fromDate: this.dateRangeValues[key][0],
                toDate: this.dateRangeValues[key][1]
            };
            return new RadioButtonItem( key, value, false );
        } );
        this.itemsForSelector.push( this.customPeriodItem );
        if ( this.data ) {
            this.selectedItem = this.itemsForSelector.find( item => item.name === this.data.name );
        }
        this.updateCheckedItems();
    }

    initForm() {
        this.invoiceSearchForm = new UntypedFormGroup( {
            period: new UntypedFormControl( this.data.name ),
        } );
    }

    initDateRangePickerForCustomPeriod() {
        let fromDate = this.dateRangeValues[reportRangeLabels[0]][0];
        let toDate = this.dateRangeValues[reportRangeLabels[0]][1];
        if ( this.data.value ) {
            fromDate = this.data.value.fromDate;
            toDate = this.data.value.toDate;
        }
        this.selectedItem.value = { fromDate, toDate };
        this.dateRangePicker = this.dateRangePickerService.generateMobileDateRangePickerOptions(
            fromDate, toDate, 'mobile-single-calendar' );
    }

    onClose() {
        this.dialogRef.close();
    }

    onPeriodChanged( event: MatRadioChange ) {
        event.value.checked = true;
        this.selectedItem = event.value;
        this.updateCheckedItems();
    }

    handleSearch() {
        this.dialogRef.close( this.selectedItem );
    }

    onDateRangeSelected( momentRange: any ) {
        this.customPeriodItem.value = { fromDate: momentRange.start, toDate: momentRange.end };
        this.selectedItem = this.customPeriodItem;
    }

    updateCheckedItems(): void {
        this.itemsForSelector = this.itemsForSelector.map(item => ({
            ...item,
            checked: item.name === this.selectedItem.name
        }));
    }
}

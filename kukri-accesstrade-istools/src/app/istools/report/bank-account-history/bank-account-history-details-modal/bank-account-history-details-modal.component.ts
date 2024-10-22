import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BankAccountHistoryDetails, NONE_VALUE } from '../../../../shared';

@Component( {
    selector: 'app-bank-account-history-details-modal',
    templateUrl: './bank-account-history-details-modal.component.html',
} )
export class BankAccountHistoryDetailsModalComponent implements OnInit {
    protected readonly NONE_VALUE = NONE_VALUE;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public bankAccount: BankAccountHistoryDetails,
        private dialogRef: MatDialogRef<BankAccountHistoryDetailsModalComponent>,
    ) {
    }


    ngOnInit() {
    }

    close() {
        this.dialogRef.close();
    }
}

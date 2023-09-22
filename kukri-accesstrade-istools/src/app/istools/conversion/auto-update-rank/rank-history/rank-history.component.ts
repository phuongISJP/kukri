import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConversionRankHistories } from '../../../../shared';

@Component({
    selector: 'app-rank-history',
    templateUrl: './rank-history.component.html',
    styleUrls: ['./rank-history.component.scss'],
})
export class RankHistoryComponent {

    constructor(
        private dialogRef: MatDialogRef<RankHistoryComponent>,
        @Inject(MAT_DIALOG_DATA) public data: ConversionRankHistories
    ) {
    }

    close() {
        this.dialogRef.close(false);
    }
}

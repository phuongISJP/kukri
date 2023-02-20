import {Component, Inject} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

@Component({
    selector: 'app-bonus-details',
    templateUrl: './bonus-details.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class BonusDetailsComponent {
    constructor(
        public dialogRef: MatDialogRef<BonusDetailsComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
    }
}

import {Component, Inject} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

@Component({
    selector: 'app-create-bonus-setting',
    templateUrl: './create-bonus-setting.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class CreateBonusSettingComponent {
    constructor(
        public dialogRef: MatDialogRef<CreateBonusSettingComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
    }

    closePopup() {
        this.dialogRef.close();
    }

}

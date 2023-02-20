import {Component, Inject} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormGroup} from "@angular/forms";

@Component({
    selector: 'app-bonus-details',
    templateUrl: './add-bonus-setting-details.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class AddBonusSettingDetailsComponent {
    randomDate : any;
    bonusSettingData : any;
    constructor(
        public dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any,
    ) {
        this.randomDate = new Date(`2022-${Math.floor(Math.random() * 12) + 2}-${Math.floor(Math.random() * 31) + 1}`);
    }

    form = new FormGroup({})

    closePopup() {
        this.dialogRef.close(false);
    }

    onSave(): void {
        this.dialogRef.close()
    }

    getBonusSettingData(event : any) {
        this.bonusSettingData = event;
        console.log('this.bonusSettingData---', this.bonusSettingData)
    }
}

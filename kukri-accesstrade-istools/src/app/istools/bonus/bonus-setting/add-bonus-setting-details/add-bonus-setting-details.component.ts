import {Component, Inject, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormGroup} from "@angular/forms";
import {BonusService, BonusSettingData, BonusSettingDetails} from "../../../../shared";

@Component({
    selector: 'app-bonus-details',
    templateUrl: './add-bonus-setting-details.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class AddBonusSettingDetailsComponent implements OnInit{
    randomDate: any;
    bonusSettingDataDetails: BonusSettingDetails;
    isLoading: boolean;

    constructor(
        public dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
        private bonusService: BonusService,
        @Inject(MAT_DIALOG_DATA) public data: BonusSettingData,
    ) {
        this.randomDate = new Date(`2022-${Math.floor(Math.random() * 12) + 2}-${Math.floor(Math.random() * 31) + 1}`);
        console.log('this.data', this.data)
    }

    ngOnInit(): void {
        this.getBonusSettingDataDetails(this.data.bonusSettingId)
    }

    form = new FormGroup({})

    closePopup() {
        this.dialogRef.close(false);
    }

    onSave(): void {
        this.dialogRef.close()
    }

    getBonusSettingDataDetails(bonusSettingId: number) {
        console.log('bonusSettingId', bonusSettingId)
        this.isLoading = true;
        this.bonusService.getBonusSettingDetails(bonusSettingId).subscribe({
            next: (response) => {
                this.bonusSettingDataDetails = response;
                this.isLoading = false;
            },
            error: (err) => {
            }
        });
    }

    getSettingConfig($event: any) {
        console.log('$event', $event)
    }
}

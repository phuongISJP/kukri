import {Component, Inject, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {FormGroup} from "@angular/forms";
import {AlertService, BonusService, BonusSettingData, BonusSettingDetails} from "../../../../shared";

@Component({
    selector: 'app-bonus-details',
    templateUrl: './add-bonus-setting-details.component.html',
    styleUrls: ['../bonus-setting.component.scss']
})
export class AddBonusSettingDetailsComponent implements OnInit {
    randomDate: any = '2023/01/01';
    bonusSettingDataDetails: BonusSettingDetails;
    isLoading: boolean;
    settings: any[] = [];
    message: string;

    constructor(
        public dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
        private bonusService: BonusService,
        private alertService: AlertService,
        @Inject(MAT_DIALOG_DATA) public data: BonusSettingData,
    ) {
        this.randomDate = new Date(`2022-${Math.floor(Math.random() * 12) + 2}-${Math.floor(Math.random() * 31) + 1}`);
    }

    ngOnInit(): void {
        this.getBonusSettingDataDetails(this.data.bonusSettingId)
    }

    form = new FormGroup({})

    closePopup() {
        this.dialogRef.close(false);
    }

    getBonusSettingDataDetails(bonusSettingId: number) {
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
        this.settings = $event;
    }

    handleSave() {
        this.dialogRef.close();
        let data = {
            ...this.bonusSettingDataDetails,
            settings: this.settings
        }
        console.log('PUT METHOD', data)
        this.message = 'Bonus Setting Details Updated Successfully';
        this.alertService.showSuccess(this.message);
    }
}

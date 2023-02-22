import {Component, Inject, OnInit} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {BonusService, Settings} from "../../../../shared";
import {Router} from "@angular/router";

@Component({
    selector: 'app-bonus-details',
    templateUrl: './bonus-details.component.html',
    styleUrls: ['../bonus-setting.component.scss', './bonus-details.component.scss']
})
export class BonusDetailsComponent implements OnInit {
    constructor(
        public dialogRef: MatDialogRef<BonusDetailsComponent>,
        private bonusService: BonusService,
        private router: Router,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
    }

    ngOnInit(): void {
        this.getBonusSettingDataDetails(this.data.bonusSettingId)
    }

    settingDetails : Settings[] = []

    displayColumns = ['Amount Greater Than or Equal To', 'Amount Less Than', 'Publisher Bonus', 'AT Bonus', 'Merchant Agent Bonus', 'Publisher Agent Bonus']

    closePopup() {
        this.dialogRef.close(false);
    }

    handleCalculate() {

    }

    getBonusSettingDataDetails(bonusSettingId: number) {
        this.bonusService.getBonusSettingDetails(bonusSettingId).subscribe({
            next: (response) => {
                this.settingDetails = response.settings;
                console.log('settingDetails', this.settingDetails)
            },
            error: (err) => {
            }
        });
    }

    handleNavigate(data: any) {
        this.dialogRef.close();
        this.router.navigate(['/istools/bonus/setting/bonus-details', data, 'site-ids']);
    }
}

import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    AlertService,
    bonusOn,
    BonusService,
    BonusSettingDetails,
    Settings,
    SharedFunctions,
    UpdateBonusSettingRequest
} from '../../../../shared';

@Component( {
    selector: 'app-bonus-details',
    templateUrl: './add-bonus-setting-details.component.html',
    styleUrls: ['../bonus-setting.component.scss']
} )
export class AddBonusSettingDetailsComponent implements OnInit {

    isLoading: boolean;
    settings: Settings[] = [];
    message: string;
    bonusOnList = {
        [bonusOn[0].value]: bonusOn[0].name,
        [bonusOn[1].value]: bonusOn[1].name,
        [bonusOn[2].value]: bonusOn[2].name,
        [bonusOn[3].value]: bonusOn[3].name
    };
    settingInvalid = false;

    constructor(
        public dialogRef: MatDialogRef<AddBonusSettingDetailsComponent>,
        private bonusService: BonusService,
        private alertService: AlertService,
        @Inject( MAT_DIALOG_DATA ) public data: BonusSettingDetails,
        private fn: SharedFunctions
    ) {
    }

    ngOnInit(): void {
        this.settings = this.data.settings;
    }

    closePopup() {
        this.dialogRef.close( false );
    }

    getSettingConfig( $event: any ) {
        this.settings = $event;
        this.settingInvalid = false;
    }

    handleSave() {
        const settings = this.fn.sortingBonusSettings(this.settings);
        const payload = new UpdateBonusSettingRequest(
            this.data.bonusSettingId,
            this.data.bonusType,
            this.data.campaignId,
            this.data.siteIds,
            this.data.fromDate,
            this.data.toDate,
            this.data.durationType,
            this.data.status,
            this.data.paymentBy,
            this.data.bonusOn,
            this.data.budgetCap,
            this.data.calculationType,
            settings
        );
        if ( !this.validSaveSetting( payload.settings ) ) {
            return;
        }
        this.bonusService.updateBonusSettingDetails( payload ).subscribe( {
            next: () => {
                this.message = 'Bonus Setting Details Updated Successfully';
                this.alertService.showSuccess( this.message );
                this.isLoading = false;
                this.dialogRef.close();
            },
            error: ( err ) => {
                this.isLoading = false;
                this.alertService.showError( err.error.errorMessage );
            }
        } );
    }

    settingFormInvalid( $event: boolean ) {
        this.settingInvalid = $event;
    }

    private validSaveSetting( settingLevels: Settings[] ): boolean {
        if ( settingLevels.length > 0 ) {
            const latestSettingItem = settingLevels[settingLevels.length - 1];
            if ( latestSettingItem.lessThan ) {
                this.alertService.showError( 'Less Than value of Latest Setting must be empty' );
                this.isLoading = false;
                return false;
            }
        }

        if ( settingLevels.length > 1 ) {
            const invalidSetting = settingLevels.some( (( setting, index ) =>
                !setting.lessThan && index < (settingLevels.length - 1)) );
            if ( invalidSetting ) {
                this.alertService.showError( 'Setting Invalid. Please add missing \'Amount Less Than\' value!' );
                this.isLoading = false;
                return false;
            }
        }
        return true;
    }
}

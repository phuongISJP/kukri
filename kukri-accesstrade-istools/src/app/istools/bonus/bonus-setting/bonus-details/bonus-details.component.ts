import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    AlertService,
    bonusOn,
    BonusService,
    BonusSettingDetails,
    CreateBonusSettingRequest,
    Permissions,
    PermissionService,
    Settings
} from '../../../../shared';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

@Component( {
    selector: 'app-bonus-details',
    templateUrl: './bonus-details.component.html',
    styleUrls: ['../bonus-setting.component.scss', './bonus-details.component.scss']
} )
export class BonusDetailsComponent implements OnInit {

    settingDetails: Settings[] = [];
    displayColumns = [
        'Amount Greater Than or Equal To',
        'Amount Less Than',
        'Publisher Bonus',
        'AT Bonus',
        'Merchant Agent Bonus',
        'Publisher Agent Bonus'];
    bonusOnList = {
        [bonusOn[0].value]: bonusOn[0].name,
        [bonusOn[1].value]: bonusOn[1].name,
        [bonusOn[2].value]: bonusOn[2].name,
        [bonusOn[3].value]: bonusOn[3].name
    };
    isLoading = false;
    siteIdsPagePath = `#/istools/bonus/setting/bonus-details/site-ids?bonusSettingId=${this.data.bonusSettingId}`;
    hasUpsertBonusPermission = false;
    hasDeleteBonusPermission = false;

    constructor(
        protected bonusService: BonusService,
        protected router: Router,
        protected alertService: AlertService,
        public dialogRef: MatDialogRef<BonusDetailsComponent>,
        @Inject( MAT_DIALOG_DATA ) public data: BonusSettingDetails,
        protected permissionService: PermissionService
    ) {
    }

    ngOnInit(): void {
        this.settingDetails = this.sortingSettings(this.data.settings);
        forkJoin([this.permissionService.hasPermission( Permissions.upsertBonus ),
                  this.permissionService.hasPermission( Permissions.deleteBonus )
              ]).subscribe(([hasUpsertBonusPermission, hasDeleteBonusPermission]) =>{
                  this.hasUpsertBonusPermission = hasUpsertBonusPermission;
                  this.hasDeleteBonusPermission = hasDeleteBonusPermission;
              });
    }

    closePopup() {
        this.dialogRef.close( false );
    }

    handleCalculate() {
        this.bonusService.calculateBonus( this.data.bonusSettingId ).subscribe( {
            next: () => {
                this.alertService.showSuccess( 'Bonus calculation is in progress.' );
            },
            error: ( err ) => {
                this.alertService.showError( err.error.errorMessage );
            }
        } );
    }

    handleCopy() {
        this.isLoading = true;
        const payload = this.prepareCreatePayload();
        this.bonusService.insertBonusSetting( payload ).subscribe( {
            next: () => {
                this.isLoading = false;
                this.alertService.showSuccess( 'Bonus setting is copied successfully.' );
                this.dialogRef.close( true );
            },
            error: ( err ) => {
                this.isLoading = false;
                this.alertService.showError( err.error.errorMessage );
            }
        } );
    }

    prepareCreatePayload(): CreateBonusSettingRequest {
        const payload = new CreateBonusSettingRequest(
            this.data.bonusType,
            this.data.campaignId,
            this.data.siteIds,
            this.data.fromDate,
            this.data.toDate,
            this.data.paymentBy,
            this.data.bonusOn,
            this.data.budgetCap,
            this.data.calculationType,
            this.data.settings
        );
        if ( this.data.durationType ) {
            Object.assign( payload, { durationType: this.data.durationType } );
        }
        return payload;
    }

    changeStatus() {
        this.bonusService.updateBonusSettingStatus(this.data.bonusSettingId, !this.data.status).subscribe( {
            next: () => {
                this.isLoading = false;
                this.alertService.showSuccess( 'Bonus setting status is changed.' );
                this.dialogRef.close( true );
            },
            error: ( err ) => {
                this.isLoading = false;
                this.alertService.showError( err.error.errorMessage );
            }
        } );
    }

    private sortingSettings( settings: Settings[] ): Settings[] {
        return settings.sort( ( a, b ) => a.greaterThanEqual - b.greaterThanEqual );
    }
}

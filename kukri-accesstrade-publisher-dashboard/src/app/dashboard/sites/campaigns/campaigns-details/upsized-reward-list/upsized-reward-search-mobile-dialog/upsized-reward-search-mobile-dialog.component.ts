import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    Inject,
    OnInit
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';

import {
    dateRangeLabels,
    Item,
    SingleItemSearchMobileDialogComponent,
    upsizedRangeLabels,
} from '../../../../../../shared';

@Component( {
    selector: 'app-upsized-reward-search-mobile-dialog',
    templateUrl: './upsized-reward-search-mobile-dialog.component.html',
    styleUrls: ['./upsized-reward-search-mobile-dialog.component.scss']
} )
export class UpsizedRewardSearchMobileDialogComponent implements OnInit, AfterViewInit {
    upsizedRewardsSearchForm: FormGroup;
    selectedCampaign: Item;
    initPeriod: string;
    upsizedRangeLabels = upsizedRangeLabels;

    get campaignFormControl(): FormControl {
        return this.upsizedRewardsSearchForm && this.upsizedRewardsSearchForm.controls['campaign'] as FormControl;
    }

    get periodFormControl(): FormControl {
        return this.upsizedRewardsSearchForm && this.upsizedRewardsSearchForm.controls['period'] as FormControl
    }

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: any,
        public dialogRef: MatDialogRef<UpsizedRewardSearchMobileDialogComponent>,
        private readonly dialog: MatDialog,
        private readonly cdr: ChangeDetectorRef,
    ) {
    }

    ngOnInit() {
        this._buildForm();
    }

    ngAfterViewInit() {
        this.cdr.detectChanges();
    }

    onOpenCampaignSelectorMobileDialog() {
        const dialogConfig = {
            data: {
                items: this.data.campaigns,
                placeholder: 'Campaign Name',
                label: 'Campaign',
                isShowSearchBox: true,
                selectedItem: this.selectedCampaign,
            },
            width: '100%',
            maxWidth: '100%',
            height: '70%',
            position: {
                bottom: '0px',
            },
        };
        this.dialog.open( SingleItemSearchMobileDialogComponent, dialogConfig ).afterClosed().subscribe( ( data ) => {
            if ( data ) {
                this.campaignFormControl.patchValue( data.value );
                this.selectedCampaign = data;
                this.upsizedRewardsSearchForm.markAsDirty();
            }
        } );
    }

    onPeriodChanged( event: any ) {
        this.initPeriod = event;
        this.periodFormControl.patchValue( event );
        this.upsizedRewardsSearchForm.markAsDirty();
    }

    onReset() {
        this.initPeriod = dateRangeLabels.THIS_MONTH;
    }

    onSubmit() {
        this.dialogRef.close( {
            selectedCampaign: this.selectedCampaign,
            initPeriod: this.initPeriod
        } );
    }

    onClose() {
        this.dialogRef.close();
    }

    private _buildForm(): void {
        this.upsizedRewardsSearchForm = new FormGroup( {
            campaign: new FormControl( this.data.selectedCampaign, Validators.required ),
            period: new FormControl( this.initPeriod ),
        } );
    }
}

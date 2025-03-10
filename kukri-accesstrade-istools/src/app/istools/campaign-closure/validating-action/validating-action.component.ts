import { Component, OnInit } from '@angular/core';
import {
    CampaignClosure
} from 'src/app/shared/models/campaign-closure/campaign-closure.model';
import { MomentService, UpsertValidatingCampaignClosure } from '../../../shared';
import { CampaignClosureService } from '../../../shared/services/campaign-closure';
import { MatDialogRef } from '@angular/material/dialog';

@Component( {
    templateUrl: 'validating-action.component.html',
    styleUrls: ['./validating-action.component.css']
} )
export class ValidatingActionComponent implements OnInit {
    dateRangePicker: any;
    note: string;
    campaignClosure: CampaignClosure;
    isLoading = false;
    message: string;
    messageClass: string;
    closedTo: any;

    constructor( private dialogRef: MatDialogRef<ValidatingActionComponent>,
                 private momentService: MomentService,
                 private campaignClosureService: CampaignClosureService ) {
    }

    ngOnInit(): void {
        this.initValueDefault();
    }

    onDateSelected( momentRange: any ): void {
        this.closedTo = this.momentService.formatDate( momentRange.end );
    }

    upsertValidating(): void {
        this.isLoading = true;
        const upserter = new UpsertValidatingCampaignClosure( this.campaignClosure.id, this.note, this.closedTo );
        this.campaignClosureService.upsertValidating( upserter ).subscribe( res => {
                this.isLoading = false;
                this.messageClass = 'alert-success';
                this.message = 'create a new campaign closure periods successfully.';
                this.dialogRef.close( {
                    event: 'Create',
                    campaignId: this.campaignClosure.campaignId
                } );
            },
            error => {
                this.messageClass = 'alert-danger';
                this.message = 'Somethings went wrong.';
                this.isLoading = false;
            } );
    }

    cancel(): void {
        this.dialogRef.close( { event: 'Cancel' } );
    }

    initValueDefault() {
        const closedFrom = this.momentService.getMomentDateStringFormat( this.campaignClosure.closedFrom, this.momentService.defaultDateTimeFormat );
        this.closedTo = this.momentService.formatDate( closedFrom );
    }
}

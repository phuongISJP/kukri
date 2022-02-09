import { Component, ViewEncapsulation, OnInit } from "@angular/core";
import {
    CampaignConversionsPending
} from '../../../shared/models';
@Component({
    templateUrl: 'process-stage-details.component.html',
})
export class ProcessStageComponent{

    campaignConversionsPending: CampaignConversionsPending;
    title: string = "Reward Pending for Approval";
}
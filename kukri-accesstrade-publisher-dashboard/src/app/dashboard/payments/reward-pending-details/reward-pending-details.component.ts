import { Component, ViewEncapsulation, OnInit } from "@angular/core";
import {
    CampaignConversionsPending
} from '../../../shared/models';
@Component({
    templateUrl: 'reward-pending-details.component.html',
})
export class RewardPendingDetailsComponent{

    campaignConversionsPending: CampaignConversionsPending;
}
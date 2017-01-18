import { Component } from '@angular/core';
import {CAMPAIGNS} from '../../../shared/mock/campaigns';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component({
	templateUrl: 'applied-campaigns.component.html'
})

export class AppliedCampaignsComponent {
    campaigns = CAMPAIGNS;
}
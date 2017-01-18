import { Component } from '@angular/core';
import {CAMPAIGNS} from '../../../shared/mock/campaigns';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component({
	templateUrl: 'new-campaigns.component.html'
})

export class NewCampaignsComponent {
    campaigns = CAMPAIGNS;
}
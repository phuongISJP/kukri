import { Component } from '@angular/core';
import {CAMPAIGNS} from '../../../../shared/mocks/campaigns';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component({
	templateUrl: 'rejected-campaigns.component.html'
})

export class RejectedCampaignsComponent {
    campaigns = CAMPAIGNS;
}
import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'campaign-advanced-search.component.html'
})

export class CampaignAdvancedSearchComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
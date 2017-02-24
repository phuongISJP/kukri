import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../../shared/mocks/campaigns';
import { CATEGORIES } from '../../../../shared/mocks/categories';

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
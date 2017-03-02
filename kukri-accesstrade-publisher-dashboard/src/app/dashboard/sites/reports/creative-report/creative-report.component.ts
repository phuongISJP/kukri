import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../../shared/mocks/campaigns';
import { CATEGORIES } from '../../../../shared/mocks/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'creative-report.component.html'
})

export class CreativeReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
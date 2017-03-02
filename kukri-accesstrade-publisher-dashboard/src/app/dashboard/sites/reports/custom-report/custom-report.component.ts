import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../../shared/mocks/campaigns';
import { CATEGORIES } from '../../../../shared/mocks/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'custom-report.component.html'
})

export class CustomReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
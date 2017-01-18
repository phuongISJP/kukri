import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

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
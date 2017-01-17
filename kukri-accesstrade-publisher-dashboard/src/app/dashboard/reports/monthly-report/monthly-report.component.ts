import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'monthly-report.component.html'
})

export class MonthlyReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
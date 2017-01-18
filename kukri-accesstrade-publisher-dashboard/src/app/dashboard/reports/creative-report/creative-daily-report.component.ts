import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'creative-daily-report.component.html'
})

export class CreativeDailyReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
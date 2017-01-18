import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
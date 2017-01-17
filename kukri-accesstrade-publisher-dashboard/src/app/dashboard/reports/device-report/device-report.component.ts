import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'device-report.component.html'
})

export class DeviceReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
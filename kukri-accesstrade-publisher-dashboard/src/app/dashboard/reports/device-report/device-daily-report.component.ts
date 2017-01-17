import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../shared/mock/campaigns';
import { CATEGORIES } from '../../../shared/mock/categories';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'device-daily-report.component.html'
})

export class DeviceDailyReportComponent {
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
}
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { SelectedCampaign } from '../../models';

@Injectable()
export class CampaignTabService {
    private selectedCampaignSource = new Subject<SelectedCampaign>();
    selectedCampaign = this.selectedCampaignSource.asObservable();

    private closedTabsSource = new Subject();
    closedTabs = this.closedTabsSource.asObservable();

    selectCampaign( selectedCampaign: SelectedCampaign ) {
        this.selectedCampaignSource.next( selectedCampaign );
    }

    closeTabs() {
        this.closedTabsSource.next();
    }
}

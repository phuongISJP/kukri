import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/Subject';

@Injectable()
export class CampaignTabService {
    private selectedCampaignSource = new Subject<{ id: number, name: string, tab: string, isAffiliated: boolean, landingUrl: string, imageUrl: string, anchorText: string }>();
    selectedCampaign = this.selectedCampaignSource.asObservable();

    private closedTabsSource = new Subject();
    closedTabs = this.closedTabsSource.asObservable();

    selectCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false, landingUrl: string = '', imageUrl: string = '', anchorText: string = '' ) {
        this.selectedCampaignSource.next( { id, name, tab, isAffiliated, landingUrl, imageUrl, anchorText });
    }

    closeTabs() {
        this.closedTabsSource.next();
    }
}
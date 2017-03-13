import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/Subject';

@Injectable()
export class CampaignTabService {
    private selectedCampaignSource = new Subject<{ id: number, name: string, tab: string }>();
    selectedCampaign = this.selectedCampaignSource.asObservable();
    
    private closedTabsSource = new Subject();
    closedTabs = this.closedTabsSource.asObservable();

    selectCampaign( id: number, name: string, tab: string ) {
        this.selectedCampaignSource.next( { id, name, tab });
    }
    
    closeTabs() {
        this.closedTabsSource.next();
    }
}
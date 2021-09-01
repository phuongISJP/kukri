import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Item } from '../../models';

@Injectable()
export class CampaignTabService {
    private selectedCampaignSource = new Subject<{ id: number, name: string, tab: string, isAffiliated: boolean, isCjAffiliateCampaign: boolean, landingUrl: string, imageUrl: string, anchorText: string, selectedOriginalCreative: Item, isQuickLinkCustom: boolean}>();
    selectedCampaign = this.selectedCampaignSource.asObservable();

    private closedTabsSource = new Subject();
    closedTabs = this.closedTabsSource.asObservable();

    selectCampaign( id: number, name: string, tab: string, isAffiliated: boolean = false, isCjAffiliateCampaign: boolean = false, landingUrl: string = '', imageUrl: string = '', anchorText: string = '', selectedOriginalCreative: Item  = null, isQuickLinkCustom: boolean = false) {
        this.selectedCampaignSource.next( { id, name, tab, isAffiliated, isCjAffiliateCampaign, landingUrl, imageUrl, anchorText, selectedOriginalCreative, isQuickLinkCustom});
    }

    closeTabs() {
        this.closedTabsSource.next();
    }
}
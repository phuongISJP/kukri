import { Component, ViewEncapsulation, Input  } from '@angular/core';
import { Campaign} from '../../../../../shared/models';
import { affiliationStatus } from '../../../../../shared/constants';

@Component({
  selector: 'app-campaign-tabs',
  templateUrl: './campaign-tabs.component.html',
  styleUrls: ['./campaign-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CampaignTabsComponent {

    @Input() campaign: Campaign;

    selectedTabName = '';
    affiliationStatus: any = affiliationStatus;
    selectedTab: number = 0;
    constructor() { }

    ngOnInit() {
        this.selectedTab = 0;
    }

    changeTab(): void {
        console.log( this.selectedTab );
  }
}

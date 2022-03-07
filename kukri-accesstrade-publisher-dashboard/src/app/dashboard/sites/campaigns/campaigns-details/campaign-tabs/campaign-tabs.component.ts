import { Component, ViewEncapsulation, Input  } from '@angular/core';
import { Campaign} from '../../../../../shared/models';

@Component({
  selector: 'app-campaign-tabs',
  templateUrl: './campaign-tabs.component.html',
  styleUrls: ['./campaign-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CampaignTabsComponent {

    @Input() campaign: Campaign;

    selectedTab: number = 0;
    constructor() { }

    ngOnInit() {
    }

    changeTab(): void {
        console.log( this.selectedTab );
  }
}

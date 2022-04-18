import { Component, ViewEncapsulation, Input  } from '@angular/core';
import { Banner, Campaign } from '../../../../../shared/models';
import { affiliationStatus, campaignTab, customCreativeTabName } from '../../../../../shared/constants';
import { CreativeService, SiteService } from 'src/app/shared';

@Component({
  selector: 'app-creative-tabs',
  templateUrl: './creative-tabs.component.html',
  styleUrls: ['./creative-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CreativeTabsComponent {

    @Input() creative: Banner;
    @Input() campaignId: number;

    selectedTabName = '';
    selectedTab: number = 0;
    customCreativeTabName = '';
    affiliationStatuses: any = affiliationStatus;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) { }

    ngOnInit() {
    }

    changeTab(): void {
    }
}

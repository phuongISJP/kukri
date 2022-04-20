import { Component, Input, OnInit } from '@angular/core';
import { Campaign } from 'src/app/shared';
import { QuickLink, TextLink } from '../../../../../../shared/models';
import { creativeType } from '../../../../../../shared/constants';
import { CreativeService, SiteService, LocalStorageService } from '../../../../../../shared/services';
import { forkJoin } from 'rxjs';
@Component({
  selector: 'app-affiliate-link-tab',
  templateUrl: './affiliate-link-tab.component.html',
  styleUrls: ['./affiliate-link-tab.component.css']
})
export class AffiliateLinkTabComponent implements OnInit {

  @Input() campaign: Campaign;
  @Input() campaignStatus: string;
  @Input() campaignTabAvailable: boolean;

  isLoading: boolean = false;
  campaignId: number;
  siteId: number;
  quickLink: QuickLink;
  textLinks: TextLink[];
  creativeTypeQuickLink: number = creativeType.quickLink;
  creativeTypeText: number = creativeType.text;

  constructor( private creativeService: CreativeService, private siteService: SiteService,
               protected localStorageService: LocalStorageService) {
  }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.campaignId = this.campaign.id;
        forkJoin( [this.creativeService.getQuickLink( this.siteId, this.campaignId ),
        this.creativeService.listTextLinks( this.siteId, this.campaignId )]
        ).subscribe( data => {
            this.quickLink = data[0];
            this.textLinks = data[1];
            this.isLoading = false;
        }, error => {
            this.isLoading = false;
        } );
    }
}

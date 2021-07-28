import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CampaignService, CreativeService, SiteService } from 'src/app/shared';
import { CreativeResultComponent } from './creative-result.component';

@Component({
  selector: 'app-e-commerce-creative-result',
  templateUrl: './e-commerce-creative-result.component.html'
})
export class ECommerceCreativeResultComponent extends CreativeResultComponent {

  constructor(creativeService: CreativeService,
    campaignService: CampaignService,
    siteService: SiteService,
    router: Router) {
      super(creativeService, campaignService, siteService, router);
    }
}

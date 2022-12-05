import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, CreativeService, SiteService, CacheService } from 'src/app/shared';
import { CreativeResultComponent } from './creative-result.component';

@Component({
  selector: 'app-e-commerce-creative-result',
  templateUrl: './e-commerce-creative-result.component.html'
})
export class ECommerceCreativeResultComponent extends CreativeResultComponent {
    isPanelActive: boolean = false;

  constructor(creativeService: CreativeService,
    campaignService: CampaignService,
    siteService: SiteService,
    router: Router,
    route: ActivatedRoute,
    cacheService: CacheService ) {
      super(creativeService, campaignService, siteService, router, route, cacheService);
    }
}

import { Component } from '@angular/core';
import { CampaignService, CreativeService, SiteService } from 'src/app/shared';
import { CreativeResultComponent } from './creative-result.component';

@Component({
  selector: 'app-others-creative-result',
  templateUrl: './others-creative-result.component.html'
})
export class OthersCreativeResultComponent extends CreativeResultComponent {

  constructor(creativeService: CreativeService,
    campaignService: CampaignService,
    siteService: SiteService) {
      super(creativeService, campaignService, siteService);
    }
}

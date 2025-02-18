import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

import { Campaign, CampaignGroup } from '../../models';
import { affiliationStatus, campaignDateFormat, campaignDetailsPath, campaignGroupName } from '../../constants';
import { TutorialContainingPageBaseComponent } from '../../../dashboard';
import { LocalStorageService } from '../../services';

@Component({
  selector: 'app-campaigns-group-block',
  templateUrl: 'campaigns-group-block.component.html',
  styleUrls: [ './campaigns-group-block.component.scss' ]
})
export class CampaignsGroupBlockComponent extends TutorialContainingPageBaseComponent implements OnChanges {
  @Input() campaignsGroup: CampaignGroup;
  @Input() currencyCode = '';
  @Input() pageSize = 6;
  @Input() selectedCampaigns = {};
  @Input() countSelectedCampaign = 0;
  @Input() selectedTabName = '';

  @Output() countSelectedCheckBox = new EventEmitter();
  @Output() confirmApplication = new EventEmitter();
  @Output() getAffiliationLinks = new EventEmitter();

  totalPages = 1;
  currentPage = 1;
  itemGroups: Campaign[][] = [];
  currentPageItems: Campaign[] = [];
  noImagePath = 'assets/images/default-img.svg';

  readonly maxCampaignBoxWidth = 320;
  readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.43;
  campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth
    ? this.preferredCampaignBoxWidthForMobile
    : undefined;
  readonly affiliationStatus: any = affiliationStatus;
  readonly datePipeDateFormat: string = campaignDateFormat;
  readonly campaignDetailsPath: string = campaignDetailsPath;

  constructor(protected localStorageService: LocalStorageService) {
    super(localStorageService);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.campaignsGroup && changes.campaignsGroup.currentValue) {
      this.campaignsGroup = changes.campaignsGroup.currentValue;
      this.splitArrayIntoPages();
    }
  }

  splitArrayIntoPages() {
    this.itemGroups = [];
    if (this.campaignsGroup && this.campaignsGroup.campaigns && this.campaignsGroup.campaigns.length > 0) {
      this.campaignsGroup.campaigns.forEach((item, index) => {
        const pageIndex = Math.floor(index / this.pageSize);
        if (!this.itemGroups[pageIndex]) {
          this.itemGroups[pageIndex] = [];
        }
        this.itemGroups[pageIndex].push(item);
      });
      this.currentPageItems = this.itemGroups[0];
      this.totalPages = this.itemGroups.length;
    }
  }

  onPageChange($event: number) {
    this.currentPageItems = this.itemGroups[$event];
  }

  onCountSelectedCheckBox(campaign: Campaign) {
    this.countSelectedCheckBox.emit(campaign);
  }

  onConfirmApplication(campaignId: number) {
    this.confirmApplication.emit(campaignId);
  }

  isForTutorial(groupName: string, first: boolean) {
    return groupName === campaignGroupName.featureCampaign && first;
  }

  onGetAffiliationLinks(campaignId: number, campaignName: string) {
    this.getAffiliationLinks.emit({ campaignId, campaignName });
  }
}

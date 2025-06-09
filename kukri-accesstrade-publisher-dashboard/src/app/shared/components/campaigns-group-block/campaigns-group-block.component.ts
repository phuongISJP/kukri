import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';

import { Campaign, CampaignGroup } from '../../models';
import { affiliationStatus, campaignDateFormat, campaignDetailsPath, campaignGroupName } from '../../constants';
import { TutorialContainingPageBaseComponent } from '../../../dashboard';
import { LocalStorageService, PublisherAccountService } from '../../services';
import { Subscription } from "rxjs";
import { Store } from "@ngrx/store";
import { AppState } from "../../../store/app.state";
import { selectPublisherCurrency } from "../../../store/selectors/account.selectors";

@Component({
  selector: 'app-campaigns-group-block',
  templateUrl: 'campaigns-group-block.component.html',
  styleUrls: [ './campaigns-group-block.component.scss' ]
})
export class CampaignsGroupBlockComponent extends TutorialContainingPageBaseComponent implements OnInit, OnChanges, OnDestroy {
  @Input() campaignsGroup: CampaignGroup;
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
  currencyCode: string;

  readonly maxCampaignBoxWidth = 320;
  readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.43;
  campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth
    ? this.preferredCampaignBoxWidthForMobile
    : undefined;
  readonly affiliationStatus: any = affiliationStatus;
  readonly datePipeDateFormat: string = campaignDateFormat;
  readonly campaignDetailsPath: string = campaignDetailsPath;
  subscriptionGetCurrency: Subscription;

  constructor(
      protected localStorageService: LocalStorageService,
      protected publisherAccountService: PublisherAccountService,
      protected store: Store<AppState>,
  ) {
    super(localStorageService);
  }

  ngOnInit() {
    this.setCurrency();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.campaignsGroup && changes.campaignsGroup.currentValue) {
      this.campaignsGroup = changes.campaignsGroup.currentValue;
      this.splitArrayIntoPages();
    }
  }

  ngOnDestroy() {
    if ( this.subscriptionGetCurrency ) {
      this.subscriptionGetCurrency.unsubscribe();
    }
  }

  setCurrency(): void {
    this.subscriptionGetCurrency = this.store.select( selectPublisherCurrency ).subscribe(
        ( currency: string ) => {
          this.currencyCode = currency;
        }
    );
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
    return groupName === campaignGroupName.featureCampaign && first && this.isTutorialAvailable(this.tutorialStep[this.tutorialStep.tapLogo]);
  }

  onGetAffiliationLinks(campaignId: number, campaignName: string) {
    this.getAffiliationLinks.emit({ campaignId, campaignName });
  }
}

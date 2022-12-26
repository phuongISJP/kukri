import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import {
  Campaign,
  CampaignService,
  campaignStatus,
  CountryService,
  LocalizationService,
  localStorageName,
  LocalStorageService,
  PublisherAccountService,
  Reward,
  rewardType,
  SiteService,
  ThousandsSeparatorPipe,
  SanitizeHtmlPipe,
  maxCampaignDescriptionByteSize
} from 'src/app/shared';
import { BaseComponent } from '../../shared/components/base.component';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import {forkJoin} from 'rxjs';

@Component({
  selector: 'app-campaign-details',
  templateUrl: './campaign-details.component.html',
  styleUrls: ['./campaign-details.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class CampaignDetailsComponent extends BaseComponent implements OnInit {

  campaignId: number;
  campaign: Campaign;
  localizedConversionWindow: string = "";
  defaultValue = ' - ';
  conversionWindow: string = "conversionWindow {}";
  validationTerm: string = '';
  requiredAction: string = '';
  rejectCondition: string = '';
  isTerminatedCampaign: boolean = false;
  currencyCode: string;
  campaignStatus = campaignStatus;
  subCategories = [];
  showFullDescription: boolean = false;
  siteId: string = '0';
  allCategoryRewardsCount: number;
  sanitizedHtml: any;
  previewIframeHeight: number = 0;
  previewIframeHeightShouldBe: number = 300;
  invalidMaxLengthCampaignDescription: boolean;
  maxCampaignDescriptionByteSize: number = maxCampaignDescriptionByteSize;

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private siteService: SiteService,
    private campaignService: CampaignService,
    private countryService: CountryService,
    private translate: TranslateService,
    private publisherAccountService: PublisherAccountService,
    private localizationService: LocalizationService,
    private localStorageService: LocalStorageService,
    protected sanitizeHtmlPipe: SanitizeHtmlPipe) {
    super();
    this.siteId = this.siteService.getCurrentSiteId();
  }

  ngOnInit() {
    this.showLoader();
    this.route.params.subscribe(params => {
      this.campaignId = params.campaignId;
      if (this.campaignId) {
        this.findCampaignDetails();
      }
    });
  }

  findCampaignDetails() {
    forkJoin([this.campaignService.getCampaignDetails(Number(this.siteId), this.campaignId),
      this.campaignService.getInfluencerCampaignDescription(this.campaignId)]).subscribe(
        ([campaignDetail, influencerCampaignDescription]) => {
          this.campaign = campaignDetail;
          this.localizeConversionWindow(this.campaign.conversionWindow);
          this.campaign.displayDescription = this.getCampaignDescription(influencerCampaignDescription);
          this.validationTerm = this.getDisplayLanguageValue(this.campaign.validationTermLocal, this.campaign.validationTermEnglish);
          this.requiredAction = this.getDisplayLanguageValue(this.campaign.requiredActionLocal, this.campaign.requiredActionEnglish);
          this.rejectCondition = this.getDisplayLanguageValue(this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish);
          this.setCurrency();
          this.isTerminatedCampaign = this.campaign.campaignStatus === this.campaignStatus.terminated;
          this.setCategories();
          this.updateOnLanguageChange();
          this.countCategoryRewards();
          this.hideLoader();
        },
        error => {
          this.hideLoader();
          this.navigatePageNotFound();
        });
  }

  navigatePageNotFound() {
    this.router.navigate(['/dashboard/404']);
  }

  back() {
    this.location.back();
  }

  localizeConversionWindow(conversionWindow: string) {
    if (!conversionWindow || conversionWindow.length === 0) {
      this.localizedConversionWindow = this.defaultValue;
    }
    else {
      let splitedConversionWindow = conversionWindow.split(" ");
      const localizationParameters: { [key: string]: string } = {};
      localizationParameters["duration"] = splitedConversionWindow[0];
      localizationParameters["units"] = this.localizationService.localize(splitedConversionWindow[1]);
      this.localizationService.localizeWithParameters(this.conversionWindow, localizationParameters).subscribe(
        localizedMessage => {
          this.localizedConversionWindow = localizedMessage;
        });
    }
  }

  getDisplayLanguageValue(description: string, englishDescription: string): string {
    let displayValue = ((description && this.countryService.getCountryCode().toLowerCase() ==
      this.localStorageService.getStringItem(
        localStorageName.locale)) || !englishDescription) ?
      description : englishDescription;
    return !displayValue || displayValue.length === 0 ? this.defaultValue : displayValue;
  }

  setCurrency(): void {
    this.publisherAccountService.getCurrency().subscribe(
      (currency: string) => {
        this.currencyCode = currency;
      }
    );
  }

  setCategories() {
    if (this.campaign.categories.length == 1) {
      this.subCategories = this.campaign.categories[0].items;
    }
  }

  updateOnLanguageChange() {
    this.translate.onLangChange.subscribe(() => {
      this.localizeConversionWindow(this.campaign.conversionWindow);
    });
  }

  countCategoryRewards() {
    this.allCategoryRewardsCount = 0;
    this.campaign.categoryRewards.forEach(item =>
      this.allCategoryRewardsCount += item.allCategoryRewards.length + 1
    );
  }

  getMaxCategoryReward(reward: Reward, merchantCountryCurrencyCode: string,
    publisherCurrencyCode: string, customerTypeLabel: string): string {
    const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
    const rewardAmount = thousandsSeparatorPipe.transform(reward.reward);
    let name = `${customerTypeLabel}: Default`;
    if (reward.customerTypeName) {
      name = `${customerTypeLabel}: ${reward.customerTypeName}`;
    }
    name = `${name} - Sales `;
    let below = '~';
    if (reward.isAllSameRewardAmount) {
      below = '';
    }
    if (reward.type == rewardType.cpaSales) {
      return `${name}(${below}${rewardAmount}%)`;
    }
    if (reward.rewardByPublisherCurrency != null) {
      const now = moment().format('MMM YYYY');
      const rewardByPublisherCurrency = thousandsSeparatorPipe.transform(reward.rewardByPublisherCurrency);
      return `${name}(${below}${rewardByPublisherCurrency} ${publisherCurrencyCode})`
    }
    return `${name}(${below}${rewardAmount} ${merchantCountryCurrencyCode})`;
  }

  getCampaignDescription(influencerCampaignDescription: string) {
    if (influencerCampaignDescription) {
      this.sanitizedHtml = this.sanitizeHtmlPipe.transform( influencerCampaignDescription );
      this.validateCampaignDescriptionLength(influencerCampaignDescription);
      this.setIframeHeight(influencerCampaignDescription);
      return '';
    }
    // if (influencerCampaignDescription) {
    //   return influencerCampaignDescription;
    // }
    return this.getDisplayLanguageValue(this.campaign.description, this.campaign.englishDescription);
  }

  setIframeHeight(influencerCampaignDescription: string) {
    if ( influencerCampaignDescription && influencerCampaignDescription.trim().length > 0 ) {
      this.previewIframeHeight = this.previewIframeHeightShouldBe;
    } else {
      this.previewIframeHeight = 0;
    }
  }

  validateCampaignDescriptionLength(influencerCampaignDescription: string) {
    this.invalidMaxLengthCampaignDescription = influencerCampaignDescription
        && influencerCampaignDescription.length > this.maxCampaignDescriptionByteSize;
  }
}

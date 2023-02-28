import { Component, Input } from '@angular/core';
import {
    campaignStatus,
    campaignTargetDeviceTypes,
    localStorageName,
    rewardType,
    statusType 
} from '../../../../../../shared/constants';
import {
    BrandBidding,
    Campaign,
    Item,
    ItemGroup,
    Reward 
} from '../../../../../../shared/models';
import {
    CampaignService,
    LocalizationService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../../../shared/services';
import { ThousandsSeparatorPipe } from '../../../../../../shared/pipes/common/thousands-separator.pipe';
import { env } from '../../../../../../../environments/environment';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';

@Component( {
    selector: 'app-details-tab',
    templateUrl: './details-tab.component.html',
    styleUrls: ['./details-tab.component.css']
})
export class DetailsTabComponent {

    @Input() campaign: Campaign;

    noImagePath = 'assets/images/no-image.png';
    isAffiliated = false;
    quickLinkUrl: string;

    currencyCode: string;

    trafficRestrictions: Item[] = [];
    targetDevices: Item[] = campaignTargetDeviceTypes;

    brandBiddingDetection = new Item( 'Brand Bidding', 'APPROVED' );

    subCategories = [];

    isLoading: boolean = false;
    isFailed: boolean = false;
    isShowBrandBiddingDetection: boolean = false;
    defaultValue = ' - ';
    campaignCategories: ItemGroup[] = [];
    validationTerm: string = '';
    requiredAction: string = '';
    rejectCondition: string = '';
    isTerminatedCampaign: boolean = false;
    campaignStatus = campaignStatus;
    conversionWindow : string = "conversionWindow {}";
    localizedConversionWindow : string = "";
    allCategoryRewardsCount: number;

    constructor(
        private campaignService: CampaignService,
        private localStorageService: LocalStorageService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private translate: TranslateService) { }

    ngOnInit() {
        this.isLoading = true;
        this.setValues();
        this.updateOnLanguageChange();
    }

    setValues() {
        this.localizeConversionWindow(this.campaign.conversionWindow);
        this.setTrafficRestriction();
        this.campaign.displayDescription = this.getDisplayLanguageValue( this.campaign.description, this.campaign.englishDescription );
        this.validationTerm = this.getDisplayLanguageValue( this.campaign.validationTermLocal, this.campaign.validationTermEnglish );
        this.requiredAction = this.getDisplayLanguageValue( this.campaign.requiredActionLocal, this.campaign.requiredActionEnglish );
        this.rejectCondition = this.getDisplayLanguageValue( this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish );
        this.setCurrency();
        this.isTerminatedCampaign = this.campaign.campaignStatus === this.campaignStatus.terminated;
        this.setTargetDevices();
        this.setCategories();
        this.setBrandBiddingDetection();
        this.countCategoryRewards();
    }

    setTrafficRestriction() {
        const name = this.campaign.selfConversion === 'ALLOWED_ONCE' ? 'Self Conversion (only once)' : 'Self Conversion' ;
        this.trafficRestrictions.push( new Item( name, this.campaign.selfConversion === 'NOT_ALLOWED' ? statusType.rejected : statusType.approved ) );
        this.trafficRestrictions.push( new Item( 'Incentive Traffic', this.campaign.pointBack ? statusType.approved : statusType.rejected ) );
    }

    setTargetDevices() {
        this.campaign.deviceTypes.forEach( deviceType => {
            this.targetDevices.forEach( targetDevice => {
                if ( deviceType == targetDevice.name ) {
                    targetDevice.value = 'APPROVED';
                }
            })
        });
    }

    setCategories() {
        if ( this.campaign.categories.length == 1 ) {
            this.subCategories = this.campaign.categories[0].items;
        }
    }

    setBrandBiddingDetection() {
        this.isLoading = true;
        if ( this.campaign.campaignStatus !== campaignStatus.terminated ) {
            this.campaignService.isBrandBiddingKeywordsAllowedBy( this.campaign.id )
                .subscribe(( isBrandBiddingKeywordsAllowed: boolean ) => {
                    if(isBrandBiddingKeywordsAllowed){
                        this.isShowBrandBiddingDetection = true;
                        this.brandBiddingDetection = new Item( 'Brand Bidding', 'REJECTED' );
                    }
                    this.isLoading = false;
                }, error => {
                    this.isLoading = false;
                    this.isFailed = true;
                });
        }
        else {
            this.isLoading = false;
        }
    }

    getDisplayLanguageValue( description: string, englishDescription: string ): string {
        let displayValue = ( ( description && this.getLocalCountryCode().toLowerCase() ==
            this.localStorageService.getStringItem(
                localStorageName.locale ) ) || !englishDescription ) ?
            description : englishDescription;
        return !displayValue || displayValue.length === 0 ? this.defaultValue : displayValue;
    }

    getLocalCountryCode(): string {
        return env.countryCode;
    }

    setCurrency(): void {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    localizeConversionWindow( conversionWindow: string ) {
        if ( !conversionWindow || conversionWindow.length === 0 ) {
            this.localizedConversionWindow = this.defaultValue;
        }
        else {
            let splitedConversionWindow = conversionWindow.split(" ");
            const localizationParameters: { [key: string]: string } = {};
            localizationParameters["duration"] = splitedConversionWindow[0];
            localizationParameters["units"] =  this.localizationService.localize( splitedConversionWindow[1] );
            this.localizationService.localizeWithParameters( this.conversionWindow, localizationParameters ).subscribe(
                localizedMessage => {
                    this.localizedConversionWindow = localizedMessage;
                });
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

    getMaxCategoryReward( reward: Reward, merchantCountryCurrencyCode: string,
                          publisherCurrencyCode: string, customerTypeLabel: string ): string {
        const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
        const rewardAmount = thousandsSeparatorPipe.transform( reward.reward );
        let name = `${customerTypeLabel}: Default`;
        if ( reward.customerTypeName ) {
            name = `${customerTypeLabel}: ${reward.customerTypeName}`;
        }
        name = `${name} - Sales `;
        let below = '~';
        if ( reward.isAllSameRewardAmount ) {
            below = '';
        }
        if ( reward.type === rewardType.cpaSales ) {
            return `${name} (${below}${rewardAmount}%)`;
        }
        if ( reward.rewardByPublisherCurrency != null ) {
            const now = moment().format( 'MMM YYYY' );
            const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( reward.rewardByPublisherCurrency );
            return `${name} (${below}${rewardByPublisherCurrency} ${publisherCurrencyCode})`;
        }
        return `${name} (${below}${rewardAmount} ${merchantCountryCurrencyCode})`;
    }
}

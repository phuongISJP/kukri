import { Component, Input, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { env } from '../../../../../../../environments/environment';
import {
    Campaign,
    campaignApplications,
    campaignStatus,
    campaignTargetDeviceTypes,
    Item,
    ItemGroup,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    Reward,
    rewardType,
    ThousandsSeparatorPipe,
    TrafficRestrictionsTooltips
} from '../../../../../../shared';

@Component( {
    selector: 'app-details-tab',
    templateUrl: './details-tab.component.html',
    styleUrls: ['./details-tab.component.css']
})
export class DetailsTabComponent implements OnInit {

    constructor(
        private localStorageService: LocalStorageService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private translate: TranslateService) { }

    @Input() campaign: Campaign;

    noImagePath = 'assets/images/no-image.png';
    isAffiliated = false;
    showFullCountries = false;
    showFullRewards = false;
    showFullDescription = false;
    currencyCode: string;

    targetDevices: Item[] = campaignTargetDeviceTypes;
    campaignApplications: Item[] = [];


    subCategories = [];

    isLoading: boolean = false;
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
    APPROVED = 'APPROVED';
    REJECTED = 'REJECTED';

    protected readonly trafficRestrictionsTooltips = TrafficRestrictionsTooltips;

    ngOnInit() {
        this.isLoading = true;
        this.setValues();
        this.updateOnLanguageChange();
    }

    setValues() {
        this.localizeConversionWindow(this.campaign.conversionWindow);
        this.campaign.displayDescription = this.getDisplayLanguageValue( this.campaign.description, this.campaign.englishDescription );
        this.validationTerm = this.getDisplayLanguageValue( this.campaign.validationTermLocal, this.campaign.validationTermEnglish );
        this.requiredAction = this.getDisplayLanguageValue( this.campaign.requiredActionLocal, this.campaign.requiredActionEnglish );
        this.rejectCondition = this.getDisplayLanguageValue( this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish );
        this.setCurrency();
        this.isTerminatedCampaign = this.campaign.campaignStatus === this.campaignStatus.terminated;
        this.setTargetDevices();
        this.setCategories();
        this.countCategoryRewards();
        this.setCampaignApplications();

    }

    setCampaignApplications() {
        campaignApplications.forEach(campaignApplication => {
            const campaignApplicationItem = new Item(campaignApplication.name, this.REJECTED);
            if (this.campaign.campaignApplication == campaignApplication.value) {
                campaignApplicationItem.value = this.APPROVED;
            }
            this.campaignApplications.push(campaignApplicationItem);
        });
    }

    setTargetDevices() {
        this.campaign.deviceTypes.forEach( deviceType => {
            this.targetDevices.forEach( targetDevice => {
                if ( deviceType == targetDevice.name ) {
                    targetDevice.value = this.APPROVED;
                }
            })
        });
        this.targetDevices.sort((a, b) => b.value.toString().localeCompare(a.value.toString()));
    }

    setCategories() {
        if ( this.campaign.categories.length == 1 ) {
            this.subCategories = this.campaign.categories[0].items;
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
                this.isLoading = false;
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
        name = `${name} - Sales`;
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

    handleHoverItem( prefix: string, index: number, isBrandBidding?: boolean) {
        const icon = document.getElementById( prefix + '-icon-' + index );
        const text = document.getElementById( prefix + '-text-' + index );
        if (!this.showFullCountries) {
        const fixedMargin = 27.8;
        const brandBiddingMargin = 22;
        const textWidth = text.offsetWidth;
        icon.style.position = 'absolute';
        icon.style.zIndex = '9999';
        icon.style.left = textWidth + (isBrandBidding ? brandBiddingMargin : fixedMargin ) + 'px';
        }
    }

    handleLeaveItem(prefix: string, index: number ) {
        const icon = document.getElementById( prefix + '-icon-' + index );
        icon.removeAttribute( 'style' );
    }

    protected readonly window = window;
}

import { AfterViewChecked, Component, Input, OnChanges, OnInit, } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { env } from '../../../../../../../environments/environment';
import * as moment from 'moment';
import {
    Campaign,
    campaignApplications,
    campaignGroupTargetDeviceTypes,
    campaignStatus,
    Item,
    ItemGroup,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    Reward,
    rewardType,
    targetDevicesConfig,
    ThousandsSeparatorPipe,
    TrafficRestrictionsTooltips,
} from '../../../../../../shared';
import { selectCurrency } from "../../../../../../store/selectors/account.selectors";
import { AppState } from "../../../../../../store/app.state";
import { Store } from "@ngrx/store";
import { Subscription } from "rxjs";
import { DomSanitizer } from "@angular/platform-browser";

@Component( {
    selector: 'app-details-tab',
    templateUrl: './details-tab.component.html',
    styleUrls: ['./details-tab.component.scss']
})
export class DetailsTabComponent implements OnInit, AfterViewChecked, OnChanges {
    @Input() campaign: Campaign;

    noImagePath = 'assets/images/no-image.png';
    showFullCountries = false;
    showFullRewards = false;
    currencyCode: string;

    targetDeviceGroups = campaignGroupTargetDeviceTypes;
    campaignApplications: Item[] = [];


    subCategories = [];

    isLoading = false;
    defaultValue = ' - ';
    validationTerm = '';
    requiredAction = '';
    rejectCondition = '';
    rejectConditions: string[] = [];
    isTerminatedCampaign = false;
    campaignStatus = campaignStatus;
    conversionWindow = 'conversionWindow {}';
    localizedConversionWindow = '';
    allCategoryRewardsCount: number;
    availableTypes: string;
    APPROVED = 'APPROVED';
    REJECTED = 'REJECTED';

    protected readonly trafficRestrictionsTooltips = TrafficRestrictionsTooltips;
    maxRewardLabel = 'Max reward';
    subscriptions: Subscription[] = []
    safeDescription: any;

    get hasConversionGroup() {
        return this.campaign && (
          this.localizedConversionWindow !== this.defaultValue
          || this.validationTerm !== this.defaultValue
          || this.rejectCondition !== this.defaultValue
          || (this.rejectConditions && this.rejectConditions.length > 0)
          || this.requiredAction !== this.defaultValue
        );
    }

    get hasRewardGroup() {
        return this.campaign && (
          (this.campaign.defaultRewards && this.campaign.defaultRewards.length > 0)
          || (this.campaign.categoryRewards && this.campaign.categoryRewards.length > 0 && this.campaign.isRewardsByCategoriesVisible)
        );
    }

    get hasTrafficGroup() {
        return this.campaign && (
          (this.campaign.invalidTrafficRestrictions && this.campaign.invalidTrafficRestrictions.length > 0)
          || (this.campaign.validTrafficRestrictions && this.campaign.validTrafficRestrictions.length > 0)
          || (this.campaign.customerCountries && this.campaign.customerCountries.length > 0)
        );
    }

    constructor(
        private localStorageService: LocalStorageService,
        private store: Store<AppState>,
        private localizationService: LocalizationService,
        private translate: TranslateService,
        private sanitizer: DomSanitizer
        ) { }

    ngOnInit() {
        this.isLoading = true;
        this.setValues();
        this.updateOnLanguageChange();
    }

    ngAfterViewChecked() {
        this.handleShowMore();
    }

    ngOnChanges() {
        if ( this.campaign && this.campaign.description ) {
            this.safeDescription = this.sanitizer.bypassSecurityTrustHtml( this.campaign.description );
        }
    }

    ngOnDestroy() {
        this.subscriptions.forEach( sub => sub.unsubscribe() )
    }

    setValues() {
        this.localizeConversionWindow( this.campaign.conversionWindow );
        this.campaign.displayDescription = this.getDisplayLanguageValue( this.campaign.description, this.campaign.englishDescription );
        this.validationTerm = this.getDisplayLanguageValue( this.campaign.validationTermLocal, this.campaign.validationTermEnglish );
        this.requiredAction = this.getDisplayLanguageValue( this.campaign.requiredActionLocal, this.campaign.requiredActionEnglish );
        this.rejectCondition = this.getDisplayLanguageValue( this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish );
        this.rejectConditions = this.campaign.rejectConditions;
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
        this.availableTypes = this.campaign.campaignApplication;
        const config = targetDevicesConfig;
        this.targetDeviceGroups.forEach((_, index) => this.checkDevice(index, false));
        const groupsToCheck = config[this.availableTypes] || config['default'];
        groupsToCheck.forEach(groupIndex => this.checkDevice(groupIndex, true));
    }

    checkDevice (groupIndex: number, isChecked: boolean) {
        this.targetDeviceGroups[groupIndex].items.map(device => {
            device.checked = isChecked && this.campaign.deviceTypes.includes(device.name);
        });
    };

    setCategories() {
        if ( this.campaign.categories.length == 1 ) {
            this.subCategories = this.campaign.categories[0].items;
        }
    }

    getDisplayLanguageValue( description: string, englishDescription: string ): string {
        const displayValue = ( ( description && this.getLocalCountryCode().toLowerCase() ==
            this.localStorageService.getStringItem(
                localStorageName.locale ) ) || !englishDescription ) ?
            description : englishDescription;
        return !displayValue || displayValue.length === 0 ? this.defaultValue : displayValue;
    }

    getLocalCountryCode(): string {
        return env.countryCode;
    }

    setCurrency(): void {
        this.subscriptions.push(this.store.select(selectCurrency).subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        ));
    }

    localizeConversionWindow( conversionWindow: string ) {
        if ( !conversionWindow || conversionWindow.length === 0 ) {
            this.localizedConversionWindow = this.defaultValue;
        } else {
            const splitedConversionWindow = conversionWindow.split( ' ' );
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
            this.rejectCondition = this.getDisplayLanguageValue(this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish);
        });
    }

    countCategoryRewards() {
        this.allCategoryRewardsCount = 0;
        this.campaign.categoryRewards.forEach(item =>
                this.allCategoryRewardsCount += item.allCategoryRewards.length + 1
        );
    }

    getMaxCategoryReward( reward: Reward, merchantCountryCurrencyCode: string,
                          publisherCurrencyCode: string, customerTypeLabel: string, maxRewardLabel: string ): string {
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
            let maxPublisherReward: string;
            if ( Number(reward.maxPublisherReward ) > 0 ) {
                maxPublisherReward = thousandsSeparatorPipe.transform( reward.maxPublisherReward );
                return `${name} : ${below}${rewardAmount}% (${maxRewardLabel}: ${maxPublisherReward} ${merchantCountryCurrencyCode})`;
            }
            return `${name} : ${below}${rewardAmount}%`;
        }
        if ( reward.rewardByPublisherCurrency != null ) {
            const now = moment().format( 'MMM YYYY' );
            const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( reward.rewardByPublisherCurrency );
            return `${name} (${below}${rewardByPublisherCurrency} ${publisherCurrencyCode})`;
        }
        return `${name} (${below}${rewardAmount} ${merchantCountryCurrencyCode})`;
    }

    showMoreToggle() {
        this.showFullCountries = !this.showFullCountries;
        this.handleShowMore();
    }

    handleShowMore() {
        const lines = document.getElementsByClassName( 'restriction-item' );
        Array.from(lines).forEach((line: HTMLElement, idx: number) => {
            this.showFullCountries || idx <= 5 ? line.classList.remove('hidden') : line.classList.add('hidden');
        });
    }
}

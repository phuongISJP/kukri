import { AfterViewChecked, Component, Input, OnInit, } from '@angular/core';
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
    TrafficRestrictionsTooltips
} from '../../../../../../shared';

@Component( {
    selector: 'app-details-tab',
    templateUrl: './details-tab.component.html',
    styleUrls: ['./details-tab.component.scss']
})
export class DetailsTabComponent implements OnInit, AfterViewChecked {
    @Input() campaign: Campaign;

    constructor(
        private localStorageService: LocalStorageService,
        private publisherAccountService: PublisherAccountService,
        private localizationService: LocalizationService,
        private translate: TranslateService) { }

    noImagePath = 'assets/images/no-image.png';
    isAffiliated = false;
    showFullCountries = false;
    showFullRewards = false;
    showFullDescription = false;
    currencyCode: string;

    targetDeviceGroups = campaignGroupTargetDeviceTypes;
    campaignApplications: Item[] = [];


    subCategories = [];

    isLoading: boolean = false;
    defaultValue = ' - ';
    campaignCategories: ItemGroup[] = [];
    validationTerm: string = '';
    requiredAction: string = '';
    rejectCondition: string = '';
    rejectConditions: string[] = [];
    isTerminatedCampaign: boolean = false;
    campaignStatus = campaignStatus;
    conversionWindow : string = "conversionWindow {}";
    localizedConversionWindow : string = "";
    allCategoryRewardsCount: number;
    availableTypes: string;
    APPROVED = 'APPROVED';
    REJECTED = 'REJECTED';

    protected readonly trafficRestrictionsTooltips = TrafficRestrictionsTooltips;

    ngOnInit() {
        this.isLoading = true;
        this.setValues();
        this.updateOnLanguageChange();
        this.campaign.upsizedRewards = [
            {
                label: 'Upsized Reward 1',
                startDate: new Date('2024-03-05 9:40'),
                endDate: new Date('2024-06-05 9:40'),
                percentage: 1,
            },
            {
                label: 'Upsized Reward 2',
                startDate: new Date('2024-03-05 9:40'),
                endDate: new Date('2024-05-03 9:40'),
                percentage: 2.1,
            },
            {
                label: 'Upsized Reward 3',
                startDate: new Date('2024-05-03 9:40'),
                endDate: new Date('2024-05-31 17:40'),
                percentage: 3.5,
            },
            {
                label: 'Upsized Reward 5',
                startDate: new Date('2024-03-03 9:40'),
                endDate: new Date('2024-04-03 9:40'),
                percentage: 5.5,
            },
            {
                label: 'Upsized Reward 6',
                startDate: new Date('2024-05-03 9:40'),
                endDate: new Date(),
                percentage: 6.3,
            }
        ];
    }

    ngAfterViewChecked() {
        this.handleShowMore();
    }

    setValues() {
        this.localizeConversionWindow(this.campaign.conversionWindow);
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

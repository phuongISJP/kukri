import { Component, Input } from '@angular/core';
import { Campaign, Item, ItemGroup, Reward, BrandBidding } from '../../../../../../shared/models';
import { affiliationStatus, rewardType, campaignTargetDeviceTypes } from '../../../../../../shared/constants';
import { CampaignService, SiteService, LocalStorageService, CategoryService, PublisherAccountService } from '../../../../../../shared/services';
import { campaignStatus, statusType, localStorageName } from "../../../../../../shared/constants";
import { env } from '../../../../../../../environments/environment';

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
    conversionWindow: string = '';
    validationTerm: string = '';
    requiredAction: string = '';
    rejectCondition: string = '';
    isTerminatedCampaign: boolean = false;
    campaignStatus = campaignStatus;

    constructor(
        private campaignService: CampaignService,
        private siteService: SiteService,
        private localStorageService: LocalStorageService,
        private categoryService: CategoryService,
        private publisherAccountService: PublisherAccountService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.setValues();
    }

    setValues() {
        this.setTrafficRestriction();
        this.campaign.displayDescription = this.getDisplayLanguageValue( this.campaign.description, this.campaign.englishDescription );
        this.conversionWindow = !this.campaign.conversionWindow || this.campaign.conversionWindow.length === 0 ? this.defaultValue : this.campaign.conversionWindow;
        this.validationTerm = this.getDisplayLanguageValue( this.campaign.validationTermLocal, this.campaign.validationTermEnglish );
        this.requiredAction = this.getDisplayLanguageValue( this.campaign.requiredActionLocal, this.campaign.requiredActionEnglish );
        this.rejectCondition = this.getDisplayLanguageValue( this.campaign.rejectConditionLocal, this.campaign.rejectConditionEnglish );
        this.setCurrency();
        this.isTerminatedCampaign = this.campaign.campaignStatus === this.campaignStatus.terminated;
        this.setTargetDevices();
        this.setCategories();
        this.setBrandBiddingDetection();
    }

    setTrafficRestriction() {
        this.trafficRestrictions.push( new Item( 'Self Conversion', this.campaign.selfConversion === 'NOT_ALLOWED' ? statusType.rejected : statusType.approved ) );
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
           /* this.categoryService.getCategories()
                .subscribe( categories => {
                    this.campaignCategories = categories;
                    let campaignCategory = this.campaignCategories.find( campaignCategory => campaignCategory.name === this.campaign.categories[0].name );
                    if ( this.campaign.categories[0].items.length != campaignCategory.items.length ) {
                        this.subCategories = this.campaign.categories[0].items;
                    }
                });*/
        }
    }

    setBrandBiddingDetection() {
        this.isLoading = true;
        if ( this.campaign.campaignStatus !== campaignStatus.terminated ) {
            this.campaignService.getBrandBiddingKeywordsBy( this.campaign.id )
                .subscribe(( brandBidding: BrandBidding ) => {
                    this.isShowBrandBiddingDetection = true;
                    this.brandBiddingDetection = new Item( 'Brand Bidding', 'REJECTED' );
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
}

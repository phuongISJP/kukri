import { Component, Input } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import {
    apiParamValueSeparator,
    campaignTabName,
    campaignTypes
} from '../../constants';
import {
    CampaignCount
} from '../../models';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService,
    GoogleChartsService,
    CategoryService
} from '../../services';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemValuesPipe } from '../../pipes';

@Component({
  selector: 'app-campaigns-search',
  templateUrl: './campaigns-search.component.html',
  styleUrls: ['./campaigns-search.component.css']
})
export class CampaignsSearchComponent {

    @Input() tab: string;

    keyword: string;
    isLoading: boolean;
    isFailed: boolean = false;
    isSearchingConditionExpanded: boolean;
    campaignCount: CampaignCount;

    campaignCategories: ItemGroup[] = [];
    campaignTypes: ItemGroup[] = [];
    countries: ItemGroup[] = [];
    selectedTabName = '';
    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];

    campaignTabs: Item[];

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.4;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;

    siteId: number;

    searchedKeyword: string = '';
    searchedCampaignCategories: string = '';
    searchedCampaignTypes: string = '';
    searchedCountries: string = '';

    selectedTabCount: number | string = '0'

    constructor(
        private campaignService: CampaignService,
        private siteService: SiteService,
        private googleChartsService: GoogleChartsService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService,
        private categoryService: CategoryService,
        private router: Router,
        private route: ActivatedRoute,
        private itemValuesPipe: ItemValuesPipe ) {
        }

    ngOnInit() {
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();

        this.categoryService.getCategories()
            .subscribe( categories => {
                this.campaignCategories = categories;
            });

        this.campaignTypes = campaignTypes;

        this.campaignService.findCustomerCountries()
            .subscribe(( customerCountries: ItemGroup[] ) => {
                this.countries = customerCountries;
            },
            error => {
                this.isFailed = true;
            });

        this.route.queryParams.subscribe( params => {
            this.isLoading = true;
            this.searchedKeyword = params['keyword'];
            this.searchedCampaignCategories = params['categories'];
            this.searchedCampaignTypes = params['campaignTypes'];
            this.searchedCountries = params['customerCountries'];

            this.keyword = this.searchedKeyword ? this.searchedKeyword : '';
            this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
            this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
            this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];
        });

    }


    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onCampaignTypeChanged( selectedCampaignTypes: ItemGroup[] ) {
        this.selectedCampaignTypes = selectedCampaignTypes;
    }

    onCountryChanged( selectedCountries: ItemGroup[] ) {
        this.selectedCountries = selectedCountries;
    }

    search() {
        this.searchedKeyword = this.keyword;
        this.searchedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
        this.searchedCampaignTypes = this.itemValuesPipe.transform( this.selectedCampaignTypes, apiParamValueSeparator );
        this.searchedCountries = this.itemValuesPipe.transform( this.selectedCountries, apiParamValueSeparator );
        this.navigateCampaignTab( ['dashboard/sites/campaigns/listing', this.tab] );
    }

    navigateCampaignTab( path: string[] ) {
        this.router.navigate( path, {
            queryParams: {
                keyword: this.searchedKeyword,
                categories: this.searchedCampaignCategories,
                campaignTypes: this.searchedCampaignTypes,
                customerCountries: this.searchedCountries
            }, replaceUrl: true
        });
    }

    transform( searchedItem: string ) {
        return searchedItem.split( apiParamValueSeparator ).map( element => new Item( '', element ) );
    }
}

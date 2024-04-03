import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    apiParamValueSeparator,
    campaignApplications,
    campaignTabName,
    campaignTypes
} from '../../constants';
import {
    CampaignCount,
    CampaignSearchCondition
} from '../../models';
import {
    CampaignService,
    CampaignTabService,
    CategoryService,
    GoogleChartsService,
    LocalStorageService,
    PublisherAccountService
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
    @Input() campaignSearchCondition: CampaignSearchCondition = new CampaignSearchCondition();
    @Output() isExpanded = new EventEmitter<boolean>();
    @Output() allSelector = new EventEmitter<ItemGroup[]>();

    keyword: string;
    isLoading: boolean;
    isFailed: boolean = false;
    isSearchingConditionExpanded: boolean;
    campaignCount: CampaignCount;

    campaignCategories: ItemGroup[] = [];
    campaignTypes: ItemGroup[] = [];
    countries: ItemGroup[] = [];
    campaignApplications: ItemGroup[] = [];
    selector: ItemGroup[] = [];
    selectedTabName = '';
    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];
    selectedCampaignApplications: Item[] = [];

    campaignTabs: Item[];

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.4;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;

    siteId: number;

    searchedKeyword: string = '';
    searchedCampaignCategories: string = '';
    searchedCampaignTypes: string = '';
    searchedCountries: string = '';
    searchedCampaignApplications: string = '';

    selectedTabCount: number | string = '0'

    constructor(
        private campaignService: CampaignService,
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
        this.campaignTypes = [];
        this.campaignApplications = [];
        campaignTypes.forEach( campaignType => {
            campaignType.checked = false;
            this.campaignTypes.push( campaignType );
        });
        campaignApplications.forEach( campaignApplication => {
            campaignApplication.checked = false;
            this.campaignApplications.push(campaignApplication);
        });
        this.searchedKeyword = this.campaignSearchCondition.keyword;
        this.searchedCampaignCategories = this.campaignSearchCondition.campaignCategories;
        this.searchedCampaignTypes = this.campaignSearchCondition.campaignTypes;
        this.searchedCountries = this.campaignSearchCondition.countries;
        this.searchedCampaignApplications = this.campaignSearchCondition.campaignApplications;

        this.keyword = this.searchedKeyword ? this.searchedKeyword : '';
        this.selectedCampaignCategories = this.searchedCampaignCategories ? this.transform( this.searchedCampaignCategories ) : [];
        this.selectedCampaignTypes = this.searchedCampaignTypes ? this.transform( this.searchedCampaignTypes ) : [];
        this.selectedCountries = this.searchedCountries ? this.transform( this.searchedCountries ) : [];
        this.selectedCampaignApplications = this.searchedCampaignApplications ? this.transform( this.searchedCampaignApplications ) : [];
        this.updateValues();
    }

    updateValues() {
        this.selector = this.selector.concat( campaignTypes );
        this.campaignTypes.forEach( campaignType => {
            this.selectedCampaignTypes.forEach( selectedCampaignType => {
                if ( campaignType.value == selectedCampaignType.value ) {
                    campaignType.checked = true;
                    selectedCampaignType.name = campaignType.name;
                }
            })
        });

        this.selector = this.selector.concat(campaignApplications);
        this.campaignApplications.forEach(campaignApplication => {
            this.selectedCampaignApplications.forEach(selectedCampaignApplication => {
                if (campaignApplication.value == selectedCampaignApplication.value) {
                    campaignApplication.checked = true;
                    selectedCampaignApplication.name = campaignApplication.name;
                }
            })
        });

        forkJoin([this.categoryService.getCategories(), this.campaignService.findCustomerCountries()]).subscribe(data => {
            const categories = data[0];
            const customerCountries = data[1];
            this.campaignCategories = categories;
            this.selector = this.selector.concat( this.campaignCategories );
            this.campaignCategories.forEach( campaignCategory => {
                this.selector = this.selector.concat( campaignCategory.items as ItemGroup[] );
                this.selectedCampaignCategories.forEach( selectedCampaignCategory => {
                    if ( campaignCategory.value == selectedCampaignCategory.value ) {
                        campaignCategory.checked = true;
                        selectedCampaignCategory.name = campaignCategory.name;
                    } else if ( campaignCategory.items ) {
                        campaignCategory.items.forEach( item => {
                            if (item.value == selectedCampaignCategory.value) {
                                item.checked = true;
                                selectedCampaignCategory.name = item.name;
                            }
                        });
                    }
                })
            });

            this.countries = customerCountries;
            this.selector = this.selector.concat( this.countries );
            this.countries.forEach( country => {
                this.selectedCountries.forEach( selectedCountry => {
                    if ( country.value == selectedCountry.value ) {
                        country.checked = true;
                        selectedCountry.name = country.name;
                    }
                })
            });
            this.allSelector.emit( this.selector );
            this.isLoading = false;
        },
        error => {
            this.isLoading = false;
            this.isFailed = true;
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

    onCampaignApplicationChanged( selectedCampaignApplications: ItemGroup[] ) {
        this.selectedCampaignApplications = selectedCampaignApplications;
    }

    search() {
        this.searchedKeyword = this.keyword;
        this.searchedCampaignCategories = this.itemValuesPipe.transform( this.selectedCampaignCategories, apiParamValueSeparator );
        this.searchedCampaignTypes = this.itemValuesPipe.transform( this.selectedCampaignTypes, apiParamValueSeparator );
        this.searchedCampaignApplications = this.itemValuesPipe.transform( this.selectedCampaignApplications, apiParamValueSeparator );
        this.searchedCountries = this.itemValuesPipe.transform( this.selectedCountries, apiParamValueSeparator );
        this.allSelector.emit( this.selector );
        this.navigateCampaignTab( ['dashboard/sites/campaigns/listing', this.tab] );
    }

    navigateCampaignTab( path: string[] ) {
        this.router.navigate( path, {
            queryParams: {
                keyword: this.searchedKeyword.trim(),
                categories: this.searchedCampaignCategories,
                campaignTypes: this.searchedCampaignTypes,
                customerCountries: this.searchedCountries,
                campaignApplications: this.searchedCampaignApplications
            }, replaceUrl: true
        });
    }

    transform( searchedItem: string ) {
        return searchedItem.split( apiParamValueSeparator ).map( element => new Item( '', element ) );
    }

    showHideSearchCondition() {
        this.isSearchingConditionExpanded = !this.isSearchingConditionExpanded;
        this.isExpanded.emit(this.isSearchingConditionExpanded);
    }
}

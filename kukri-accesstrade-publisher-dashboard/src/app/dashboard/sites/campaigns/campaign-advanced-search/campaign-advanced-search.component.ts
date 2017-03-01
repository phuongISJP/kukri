import { Component } from '@angular/core';
import { ItemGroup, Item, Campaign, Checkbox } from '../../../../shared/models';
import { categoryGroups, hasCategoryChildren, campaignTypes, affiliationStatuses } from '../../../../shared/constants';
import { CampaignService, SiteService, CheckboxService } from '../../../../shared/services';

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent {
    campaignTypes: Checkbox[] = [];
    affiliationStatuses: Checkbox[] = [];
    keyword: string;
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];

    campaigns: Campaign[] = [];
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        private campaignService: CampaignService,
        private siteService: SiteService,
        private checkboxService: CheckboxService ) { }

    ngOnInit() {
        this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes );
        this.affiliationStatuses = this.checkboxService.initCheckboxes( affiliationStatuses );
    }

    search() {
        this.isLoading = true;

        this.campaignService.searchCampaigns(
            this.siteService.getCurrentSiteId(),
            this.keyword,
            this.selectedCategories,
            this.campaignTypes,
            this.affiliationStatuses ).subscribe(
            ( response: any ) => {
                this.campaigns = response.content;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
            );
    }

    onCategoryChanged( selectedCategories: ItemGroup[] ) {
        this.selectedCategories = selectedCategories;
    }
}
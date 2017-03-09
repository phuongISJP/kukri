import { Component } from '@angular/core';
import { ItemGroup, Item, Campaign, Checkbox } from '../../../../shared/models';
import { categoryGroups, hasCategoryChildren, campaignTypes, affiliationStatuses, affiliationStatus } from '../../../../shared/constants';
import { CampaignService, SiteService, CheckboxService } from '../../../../shared/services';
import { CheckboxFilterPipe } from '../../../../shared/pipes';

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent {
    campaignTypes: Checkbox[] = [];
    affiliationStatus: any = affiliationStatus;
    affiliationStatuses: Checkbox[] = [];
    keyword: string;
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];

    campaigns: Campaign[] = [];
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;

    constructor(
        private campaignService: CampaignService,
        private siteService: SiteService,
        private checkboxService: CheckboxService,
        private checkboxFilterPipe: CheckboxFilterPipe ) { }

    ngOnInit() {
        this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes );
        this.affiliationStatuses = this.checkboxService.initCheckboxes( affiliationStatuses );
    }

    search() {
        this.isLoading = true;
        let selectedCampaignTypes: Checkbox[] = this.checkboxFilterPipe.transform( this.campaignTypes );
        let selectedAffiliationStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.affiliationStatuses );

        if ( selectedCampaignTypes.length == 0
            && selectedAffiliationStatuses.length == 0
            && this.selectedCategories.length == 0
            && ( !this.keyword || this.keyword.length == 0 ) ) {
            return;
        }

        this.campaignService.searchCampaigns(
            this.siteService.getCurrentSiteId(),
            this.keyword,
            this.selectedCategories,
            selectedCampaignTypes,
            selectedAffiliationStatuses ).subscribe(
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

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;
        
        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [];

        for ( let i: number = 0; i < this.campaigns.length; i++ ) {
            if ( this.campaigns[i].isSelected ) {
                selectedCampaignIds.push( this.campaigns[i].id );
            }
        }

        this.campaignService.applyCampaigns(siteId, selectedCampaignIds).subscribe(
            ( isApplied: boolean ) => {
                if (isApplied) {
                    this.isApplied = isApplied;
                    this.search();
                } else {
                    this.isFailed = true; 
                    this.isLoading = false; 
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
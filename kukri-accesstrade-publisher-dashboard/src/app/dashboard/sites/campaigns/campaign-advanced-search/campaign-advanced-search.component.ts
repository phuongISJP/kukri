import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Item, Campaign, Checkbox } from '../../../../shared/models';
import { categoryGroups, hasCategoryChildren, campaignTypes, affiliationStatuses, affiliationStatus, selfConversionRestriction, campaignTab, affiliationStatusTrans } from '../../../../shared/constants';
import { CampaignService, SiteService, CheckboxService, CampaignTabService } from '../../../../shared/services';
import { CheckboxFilterPipe } from '../../../../shared/pipes';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent {
    campaignTab: any = campaignTab;
    campaignTypes: Checkbox[] = [];
    affiliationStatus: any = affiliationStatus;
    affiliationStatuses: Checkbox[] = [];
    selfConversionRestriction: any = selfConversionRestriction;
    keyword: string;
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];

    campaigns: Campaign[] = [];
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;
    affiliationStatusTran = affiliationStatusTrans;

    constructor(
        private route: ActivatedRoute, 
        private campaignTabService: CampaignTabService,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private checkboxService: CheckboxService,
        private checkboxFilterPipe: CheckboxFilterPipe,
        private translate: TranslateService ) { }

    ngOnInit() {
        this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes );
        this.affiliationStatuses = this.checkboxService.initCheckboxes( affiliationStatuses );

        this.route.params.subscribe( params => {
            this.keyword = params['name'];
            let campaignId: number = parseInt(params['id']);
            
            if (campaignId && this.keyword) {
                this.search();
                this.showCampaign(campaignId, this.keyword, this.campaignTab.details);
            }
        });
    }

    search() {
        this.isLoading = true;

        let selectedCampaignTypes: Checkbox[] = this.checkboxFilterPipe.transform( this.campaignTypes );
        let selectedAffiliationStatuses: Checkbox[] = this.checkboxFilterPipe.transform( this.affiliationStatuses );
        // If search conditions include REJECTED then add CANCELED condition to search; read more #5970
        if(this.isStatusChecked("REJECTED", selectedAffiliationStatuses)){
            selectedAffiliationStatuses =this.addStatusCondition("CANCELED", selectedAffiliationStatuses);
        }else
        {
            selectedAffiliationStatuses = this.removeStatusCondition("CANCELED", selectedAffiliationStatuses);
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
    
    showCampaign(id: number, name: string, tab: string, isAffiliated: boolean = true) {
        this.campaignTabService.selectCampaign(id, name, tab, isAffiliated);
    }
    isStatusChecked(status:string, selectedAffiliationStatuses: Checkbox[]) : boolean{
        for (let AffiliateStatus of selectedAffiliationStatuses){
            if (AffiliateStatus.name == status && AffiliateStatus.value == true){
                return true;
            }
        }
        return false;
    }
    addStatusCondition(StatusName : string, selectedAffiliationStatuses: Checkbox[]) : Checkbox[]{
        if(!this.isStatusChecked(StatusName, selectedAffiliationStatuses))
        {
            let checkBoxHolder : Checkbox = new Checkbox(StatusName, true);
            selectedAffiliationStatuses.push(checkBoxHolder);
        }
        return selectedAffiliationStatuses;
    }
    removeStatusCondition(StatusName : string, selectedAffiliationStatuses: Checkbox[]) : Checkbox[]{
        if(this.isStatusChecked(StatusName, selectedAffiliationStatuses))
        {
            for (let index = 0; index < selectedAffiliationStatuses.length; index ++){
                if(selectedAffiliationStatuses[index].name == StatusName)
                {
                    selectedAffiliationStatuses.splice(index,1);
                }
            }
        }
        return selectedAffiliationStatuses;
    }
}
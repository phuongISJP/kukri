import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Item, Campaign, Checkbox, PopupConfiguration } from '../../../../shared/models';
import {
    categoryGroups,
    hasCategoryChildren,
    campaignTypes,
    affiliationStatuses,
    affiliationStatus,
    campaignTab,
    affiliationStatusLocalization,
    ResponseMessageAfterApplyCampaign,
    ResponseStatusCodes,
    defaultPopupActionsButtonName,
    defaultPopupOptions
} from '../../../../shared/constants';
import { CampaignService, SiteService, CheckboxService, CampaignTabService, LocalizationService } from '../../../../shared/services';
import { CheckboxFilterPipe } from '../../../../shared/pipes';
import { TranslateService } from 'ng2-translate';
import { Response } from "@angular/http";

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent {
    campaignTab: any = campaignTab;
    campaignTypes: Checkbox[] = [];
    affiliationStatus: any = affiliationStatus;
    affiliationStatuses: Checkbox[] = [];
    keyword: string;
    categoryGroups: ItemGroup[] = categoryGroups;
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];

    campaigns: Campaign[];
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;
    responseMessage: string;
    affiliationStatusLocalization = affiliationStatusLocalization;
    isPopupConfirmationApplicationAllowed: boolean;
    popupConfirmationApplicationConfiguration: PopupConfiguration;

    constructor(
        private route: ActivatedRoute, 
        private campaignTabService: CampaignTabService,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private checkboxService: CheckboxService,
        private checkboxFilterPipe: CheckboxFilterPipe,
        private translate: TranslateService,
        private localizationService: LocalizationService) { }

    ngOnInit() {
        this.isPopupConfirmationApplicationAllowed = false;
        this.popupConfirmationApplicationConfiguration = new PopupConfiguration();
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

        if(selectedAffiliationStatuses.length == 0){
            for (let affiliationStatus of this.affiliationStatuses){
                this.addStatusCondition(affiliationStatus.name, selectedAffiliationStatuses);
            }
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

        this.campaignService.applyCampaignsAndGetResponseStatus( siteId, selectedCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                if ( responseStatus ) {
                    this.setMessageAfterApplyCampaign(responseStatus);
                    this.search();
                } else {
                    this.responseMessage = ResponseMessageAfterApplyCampaign.unknown;
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.setMessageAfterApplyCampaign(error.status);
            }
        );
    }

    setMessageAfterApplyCampaign( status: number ): void {
        this.responseMessage = ResponseMessageAfterApplyCampaign[status]? ResponseMessageAfterApplyCampaign[status] : ResponseMessageAfterApplyCampaign.unknown;
        if( status == ResponseStatusCodes.ok || status == ResponseStatusCodes.accepted )
        {
            this.isFailed = false;
            this.isApplied = true;
        } else {
            this.isFailed = true;
            this.isLoading = false;
        }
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
    addStatusCondition(StatusName : string, selectedAffiliationStatuses: Checkbox[]) : void {
        if(!this.isStatusChecked(StatusName, selectedAffiliationStatuses))
        {
            let checkBoxHolder : Checkbox = new Checkbox(StatusName, true);
            selectedAffiliationStatuses.push(checkBoxHolder);
        }
    }

    showConfirmationBeforeApplying(): void {
        this.popupConfirmationApplicationConfiguration = new PopupConfiguration();
        this.popupConfirmationApplicationConfiguration.title = defaultPopupOptions.confirmationTitle;
        this.popupConfirmationApplicationConfiguration.message = defaultPopupOptions.confirmationCampaignApplicationMessage;
        this.popupConfirmationApplicationConfiguration.actionConfirmationButtonName = "yes";
        this.popupConfirmationApplicationConfiguration.actionCancellationButtonName = "no";
        this.isPopupConfirmationApplicationAllowed = true;
    }

    popupConfirmationApplicationResult(isConfirmed: boolean): void{
        this.isPopupConfirmationApplicationAllowed = false;
        if(isConfirmed){
            this.apply();
        }
    }

}

import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ItemGroup, Checkbox, Item } from '../../../../shared/models';
import {
    campaignTab,
    hasCategoryChildren,
    campaignTypes,
    affiliationStatuses,
    affiliationStatus,
    affiliationStatusLocalization,
    ResponseMessageAfterApplyCampaign,
    countryNames,
    countryCodeTypes,
    countryCodes,
} from '../../../../shared/constants';
import {
    CampaignService,
    SiteService,
    CheckboxService,
    CampaignTabService,
    CategoryService,
    CountryService,
    LocalStorageService
} from '../../../../shared/services';
import { CheckboxFilterPipe } from '../../../../shared/pipes';
import { TranslateService } from '@ngx-translate/core';
import { Response } from "@angular/http";
import { MultiCampaignApplicationComponent } from "../campaign-base/multi-campaign-application.component";
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'campaign-advanced-search.component.html',
})

export class CampaignAdvancedSearchComponent extends MultiCampaignApplicationComponent {
    campaignTypes: Checkbox[] = [];
    affiliationStatus: any = affiliationStatus;
    affiliationStatuses: Checkbox[] = [];
    keyword: string;
    categoryGroups: ItemGroup[] = [];
    hasCategoryChildren: boolean = hasCategoryChildren;
    selectedCategories: ItemGroup[] = [];
    affiliationStatusLocalization = affiliationStatusLocalization;
    campaignTab: any = campaignTab;
    isCountrySelectionEnabled = env.isCountrySelectionEnabled;
    publisherCouturyCode: string = '';
    countryCodeTypes:Checkbox[] = [];
    countryNames = countryNames;
    globalCountryCode:string = countryCodes.singapore;

    constructor(
        protected route: ActivatedRoute,
        protected campaignTabService: CampaignTabService,
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected checkboxService: CheckboxService,
        protected checkboxFilterPipe: CheckboxFilterPipe,
        protected translate: TranslateService,
        protected countryService: CountryService,
        private categoryService: CategoryService,
        protected localStorageService: LocalStorageService) {
        super( siteService, campaignService, campaignTabService, countryService, localStorageService);
    }

    ngOnInit() {
        this.setPublisherCountryCode();
        this.campaignTypes = this.checkboxService.initCheckboxes( campaignTypes );
        this.affiliationStatuses = this.checkboxService.initCheckboxes( affiliationStatuses );
        this.countryCodeTypes = this.checkboxService.initCheckboxes( countryCodeTypes );

        this.categoryService.getCategories().subscribe( categories => {
            this.categoryGroups = categories;
        } );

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
        let selectedCountriesCodes: Checkbox[] = this.checkboxFilterPipe.transform( this.countryCodeTypes );

        this.campaignService.searchCampaigns(
            this.siteService.getCurrentSiteId(),
            this.keyword,
            this.selectedCategories,
            selectedCampaignTypes,
            selectedAffiliationStatuses,
            selectedCountriesCodes ).subscribe(
            ( response: any ) => {
                this.campaigns = response.content;
                this.setCurrency();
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

    setPublisherCountryCode(){
        if ( this.isCountrySelectionEnabled ) {
            this.countryService.getPublisherCountryCode().subscribe(
                ( countryCode: string ) => {
                    this.publisherCouturyCode = countryCode;
                }
            );
        }
    }
}

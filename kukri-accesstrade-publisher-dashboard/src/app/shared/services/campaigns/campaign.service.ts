import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from '../common';
import { CheckboxNamesPipe, ItemValuesPipe } from '../../pipes';
import {
    BrandBidding,
    Campaign,
    CampaignCount,
    ItemGroup,
    TrackingDetails
} from '../../models';
import { apiParamSeparator } from '../../constants';
import { PopupConfiguration } from '../../models/popup/popup-configuration.model';
import { defaultPopupOptions } from '../../constants/popup';

@Injectable()
export class CampaignService {
    countCampaignSummary: BehaviorSubject<CampaignCount> = new BehaviorSubject<CampaignCount>(new CampaignCount());
    countCampaignSummary$: Observable<CampaignCount> = this.countCampaignSummary.asObservable();
    latestCampaigns: BehaviorSubject<Campaign[]> = new BehaviorSubject<Campaign[]>([]);
    latestCampaigns$: Observable<Campaign[]> = this.latestCampaigns.asObservable();
    private applicationConfirmationPopupConfiguration: PopupConfiguration = new PopupConfiguration();

    readonly separator = '?';

    constructor( private apiService: ApiService,
                 private checkboxNamesPipe: CheckboxNamesPipe,
                 private itemValuesPipe: ItemValuesPipe, ) {
    }

    listAppliedCampaigns( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string, startIndex: number = 0, size: number = 0  ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator, startIndex, size);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/applied${parameters}` );
    }

    listAffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string, startIndex: number = 0, size: number = 0  ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator, startIndex, size);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/affiliated${parameters}` );
    }

    listAffiliatedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/affiliated/names?siteId=${siteId}` );
    }

    listAffiliatedRejectedProhibitedCampaignsName( siteId: number ): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/affiliated-rejected-prohibited/names?siteId=${siteId}` );
    }

    listRunningCampaignsName(): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/campaigns/running/names-ids` );
    }

    listRejectedCampaigns( siteId: number, keyword: string, selectedCategories: string,
         selectedCampaignTypes: string, selectedCampaignApplications: string,
         selectedCountries: string, startIndex: number = 0, size: number = 0 ): Observable<Campaign[]> {
         const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                 selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                 this.separator, startIndex, size);
         return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/rejected${parameters}` );
     }

    listUnaffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string, startIndex: number = 0, size: number = 0  ): Observable<any> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator, startIndex, size);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/unaffiliated${parameters}` );
    }

    listFeaturedCampaigns( siteId: number, keyword?: string, selectedCategories?: string,
                           selectedCampaignTypes?: string, selectedCampaignApplications?: string,
                           selectedCountries?: string ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
            selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
            this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/featured-summary${parameters}` );
    }

    listFastestGrowingCampaigns( siteId: number, keyword?: string, selectedCategories?: string,
                                 selectedCampaignTypes?: string, selectedCampaignApplications?: string,
                                 selectedCountries?: string ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/fastest-growing-summary${parameters}` );
    }

    listTopCampaigns( siteId: number, keyword?: string, selectedCategories?: string,
                      selectedCampaignTypes?: string, selectedCampaignApplications?: string,
                      selectedCountries?: string ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/top-summary${parameters}` );
    }

    listPausedCampaigns( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string, startIndex: number = 0, size: number = 0  ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator, startIndex, size);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/paused-summary${parameters}` );
    }

    listTerminatedCampaigns( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCampaignApplications: string,
            selectedCountries: string, startIndex: number = 0, size: number = 0  ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                this.separator, startIndex, size);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/terminated-summary${parameters}` );
    }

    applyCampaigns( siteId: number, campaignIds: number[] ): Observable<boolean> {
        return this.apiService.postDataAndExtractResult( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    /**
     * Apply campaigns and get response status code;
     * @param {number} siteId
     * @param {number[]} campaignIds
     * @returns {Observable<number>}
     */
    applyCampaignsAndGetResponseStatus(siteId: number, campaignIds: number[] ): Observable<number> {
        return this.apiService.postDataAndGetResponseStatus( `/v1/campaigns/affiliate`,
            {
                "siteId": siteId,
                "campaignIds": campaignIds
            }
        );
    }

    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> {
        return this.apiService.getData( `/v1/campaigns/${campaignId}?siteId=${siteId}` );
    }

    getPromotedCampaigns(): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/campaigns/promoted` );
    }

    getLatestCampaigns(): Observable<Campaign[]> {
        return this.apiService.getData( `/v1/campaigns/latest` );
    }

    /**
     *  Create and initiate PopupConfiguration instance for showing affiliate application confirmation popup;
     * @returns {PopupConfiguration}
     */
    getApplicationConfirmationPopupConfiguration(): PopupConfiguration {
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.applicationConfirmationPopupConfiguration.title = defaultPopupOptions.confirmationTitle;
        this.applicationConfirmationPopupConfiguration.message = defaultPopupOptions.affiliateApplicationConfirmationMessage;
        this.applicationConfirmationPopupConfiguration.actionConfirmationButtonName = "Yes";
        this.applicationConfirmationPopupConfiguration.actionCancellationButtonName = "No";
        this.applicationConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs';
        return this.applicationConfirmationPopupConfiguration;
    }

    getEnabledLandingPageTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return this.apiService.getDataAndExtractDataWithoutJwt( `/campaigns/landing-page-tracking-details/enabled?countryCode=${countryCode}&trackingName=${trackingName}` );
    }

    getEnabledConversionTrackingDetails( countryCode: string, trackingName: string ): Observable<TrackingDetails> {
        return this.apiService.getDataAndExtractDataWithoutJwt( `/campaigns/conversion-tracking-details/enabled?countryCode=${countryCode}&trackingName=${trackingName}` );
    }

    findCampaignStatus( campaignId: number ): Observable<any> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/campaign-status?campaignId=${campaignId}` );
    }

    isAffiliated( campaignId: number, siteId: number ): Observable<boolean> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/sites/${siteId}/is-affiliated` );
    }

    getCampaignsAvailableForPromos(siteId: number): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/promos-available/names?siteId=${siteId}` );
    }

    isEnabledInfluencerReferral ( campaignId: number ): Observable<boolean> {
        return this.apiService.getData( `/v1/publishers/me/referral/referral-setting/is-enabled-influencer?campaignId=${campaignId}` );
    }

    createListCampaignParameter( keyword: string, selectedCategories: string,
                                 selectedCampaignTypes: string, selectedCampaignApplications: string,
                                 selectedCountries: string, targetSeparator: string,
                                 startIndex: number = 0, size: number = 0 ): string {
        const parameters: string[] = [];

        if ( keyword && keyword.length > 0 ) {
            parameters.push( `keyword=${keyword}` );
        }
    
        if ( selectedCategories && selectedCategories.length > 0 ) {
            parameters.push( `categories=${selectedCategories}` );
        }
    
        if ( selectedCampaignTypes && selectedCampaignTypes.length > 0 ) {
            parameters.push( `campaignTypes=${selectedCampaignTypes}` );
        }

        if ( selectedCampaignApplications && selectedCampaignApplications.length > 0 ) {
            parameters.push( `campaignApplications=${selectedCampaignApplications}` );
        }

        if ( selectedCountries && selectedCountries.length > 0 ) {
            parameters.push( `customerCountries=${selectedCountries}` );
        }

        if ( size > 0 ) {
            const page = Math.floor( startIndex / size ) + 1;
            parameters.push( `page=${page}&limit=${size}` );
        }

        const separator = parameters.length > 0 ? targetSeparator : '';
        return `${separator}${parameters.join( apiParamSeparator )}`;
    }

    findCustomerCountries(): Observable<ItemGroup[]> {
        return this.apiService.getData( `/v1/campaigns/customer-countries` );
    }

    countCampaignSummaries( siteId: number, keyword: string, selectedCategories: string,
                            selectedCampaignTypes: string, selectedCampaignApplications: string,
                            selectedCountries: string): Observable<CampaignCount> {
        const separator = '?';
        const parameters = this.createListCampaignParameter(keyword, selectedCategories,
                selectedCampaignTypes, selectedCampaignApplications, selectedCountries,
                separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${siteId}/campaigns/count-summary${parameters}`);
    }

    getBrandBiddingKeywordsBy( campaignId: number ): Observable<BrandBidding> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/brand-bidding/keywords` );
    }
}
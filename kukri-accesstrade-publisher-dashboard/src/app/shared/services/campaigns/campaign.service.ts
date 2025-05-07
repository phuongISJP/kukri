import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {ApiService, MomentService} from '../common';
import {
    ApplyCampaignRequest,
    BrandBidding,
    Campaign,
    CampaignCount,
    CountCampaignSummariesRequest,
    FindCampaignDetailsRequest,
    FindCampaignListRequest,
    ItemGroup,
    PopupConfiguration,
    TrackingDetails,
    UpsizedReward
} from '../../models';
import {
    HourlyRewardItem,
    HourlyRewardResponse
} from '../../models/campaigns/hourly-reward.model';
import {apiParamSeparator, defaultPopupOptions} from '../../constants';

@Injectable()
export class CampaignService {
    latestCampaigns: BehaviorSubject<Campaign[]> = new BehaviorSubject<Campaign[]>([]);
    latestCampaigns$: Observable<Campaign[]> = this.latestCampaigns.asObservable();
    private applicationConfirmationPopupConfiguration: PopupConfiguration = new PopupConfiguration();

    readonly separator = '?';

    constructor( private apiService: ApiService, private momentService: MomentService) {
    }

    listAppliedCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/applied${parameters}` );
    }

    listAffiliatedCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/affiliated${parameters}` );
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

    listRejectedCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/rejected${parameters}` );
    }

    listUnaffiliatedCampaigns( conditions: FindCampaignListRequest ): Observable<any> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/unaffiliated${parameters}` );
    }

    listFastestGrowingCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/fastest-growing-summary${parameters}` );
    }

    listTopCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/top-summary${parameters}` );
    }

    listPausedCampaigns( conditions: FindCampaignListRequest  ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/paused-summary${parameters}` );
    }

    listTerminatedCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/terminated-summary${parameters}` );
    }

    listFeaturedCampaigns( conditions: FindCampaignListRequest ): Observable<Campaign[]> {
        const parameters = this.createListCampaignParameter(conditions, this.separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/featured-summary${parameters}` );
    }

    /**
     * Apply campaigns and get response status code;
     * @returns [1,0] - response status;
     * @param payload - for applying campaigns;
     */
    applyCampaignsAndGetResponseStatus( payload: ApplyCampaignRequest ): Observable<number> {
        return this.apiService.postDataAndGetResponseStatus( `/v1/campaigns/affiliate`, payload );
    }

    getCampaignDetails( conditions: FindCampaignDetailsRequest): Observable<Campaign> {
        const parameters = [];
        parameters.push( `siteId=${conditions.siteId}` );
        if ( conditions.fromDate ) {
            parameters.push( `fromDate=${this.formatFromDate(conditions.fromDate)}` );
        }
        if ( conditions.toDate ) {
            parameters.push( `toDate=${this.formatToDate(conditions.toDate)}` );
        }
        return this.apiService.getData( `/v1/campaigns/${conditions.campaignId}?${parameters.join( apiParamSeparator )}` );
    }

    getHourlyReward( conditions: FindCampaignDetailsRequest): Observable<HourlyRewardResponse> {
        const parameters = [];
        parameters.push( `siteId=${conditions.siteId}` );

        if ( conditions.fromDate ) {
            parameters.push( `fromDate=${this.formatFromDate(conditions.fromDate)}` );
        } else {
            const startOfMonth = this.momentService.getMomentStartDateOfThisMonth();
            const startOfMonthStr = this.momentService.formatDate(startOfMonth, this.momentService.defaultDateFormat);
            parameters.push( `fromDate=${this.formatFromDate(startOfMonthStr)}` );
        }

        if ( conditions.toDate ) {
            parameters.push( `toDate=${this.formatToDate(conditions.toDate)}` );
        } else {
            const endOfMonth = this.momentService.getMomentEndDateOfThisMonth();
            const endOfMonthStr = this.momentService.formatDate(endOfMonth, this.momentService.defaultDateFormat);
            parameters.push( `toDate=${this.formatToDate(endOfMonthStr)}` );
        }

        return this.apiService.getData( `/v1/campaigns/${conditions.campaignId}/hourly-reward?${parameters.join( apiParamSeparator )}` );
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

    isEnabledInfluencerReferral( campaignId: number ): Observable<boolean> {
        return this.apiService.getData( `/v1/publishers/me/referral/referral-setting/is-enabled-influencer?campaignId=${campaignId}` );
    }

    createListCampaignParameter( conditions: FindCampaignListRequest, targetSeparator: string ): string {
        const {
            keyword, selectedCategories,
                                 selectedCampaignTypes, selectedCampaignApplications,
                                 selectedCountries,
                                 startIndex, size
        } = conditions;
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

    countCampaignSummaries( conditions: CountCampaignSummariesRequest ): Observable<CampaignCount> {
        const separator = '?';
        const parameters = this.createListCampaignParameter(conditions, separator);
        return this.apiService.getData( `/v1/publishers/me/sites/${conditions.siteId}/campaigns/count-summary${parameters}`);
    }

    getBrandBiddingKeywordsBy( campaignId: number ): Observable<BrandBidding> {
        return this.apiService.getData( `/v1/publishers/me/campaigns/${campaignId}/brand-bidding/keywords` );
    }

    buildCampaignUpsizedRewardsPath( campaignId: number, period?: string ): string {
        const parameters = [];
        if ( period ) {
            parameters.push( `period=${period}` );
        }
        return `/dashboard/sites/campaigns/${campaignId}/all-upsized-rewards?${parameters.join( apiParamSeparator )}`;
    }

    detectUpsizedRewards( campaign: Campaign ) {
        let upsizedRewards = [];
        if ( campaign.defaultRewards.length > 0 || campaign.categoryRewards.length > 0 ) {
            upsizedRewards = campaign.defaultRewards.slice();

            if ( campaign.categoryRewards.length > 0 ) {
                const rewards = campaign.categoryRewards.reduce( ( acc, categoryReward ) => {
                    return acc.concat( categoryReward.allCategoryRewards );
                }, [] );
                upsizedRewards = upsizedRewards.concat( rewards );
            }
        }
        return upsizedRewards.filter((reward: UpsizedReward) => reward.reward > reward.previousReward);
    }

    detectHourlyRewards( hourlyRewards: HourlyRewardItem[] ): HourlyRewardItem[] {
        return hourlyRewards.filter((item: HourlyRewardItem) =>
            item.monthlyReward !== item.reward);
    }

    formatFromDate( fromDate: string ): string {
        return this.momentService.getStartDateTimeOfGivenDate( fromDate );
    }

    formatToDate( toDate: string ): string {
        return this.momentService.getEndDateTimeOfGivenDate( toDate );
    }
}

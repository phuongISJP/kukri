import { createReducer, on } from '@ngrx/store';
import {
    applyCampaign,
    applyCampaignCancelled,
    applyCampaignFailure,
    applyCampaignSuccess,
    countCampaignSummariesFailure,
    countCampaignSummariesSuccess,
    loadLatestCampaigns,
    loadLatestCampaignsFailure,
    loadLatestCampaignsSuccess,
    loadListAffiliatedCampaigns,
    loadListAffiliatedCampaignsFailure,
    loadListAffiliatedCampaignsSuccess,
    loadListAppliedCampaigns,
    loadListAppliedCampaignsFailure,
    loadListAppliedCampaignsSuccess,
    loadListPausedCampaigns,
    loadListPausedCampaignsFailure,
    loadListPausedCampaignsSuccess,
    loadListRejectedCampaigns,
    loadListRejectedCampaignsFailure,
    loadListRejectedCampaignsSuccess,
    loadListTerminatedCampaigns,
    loadListTerminatedCampaignsFailure,
    loadListTerminatedCampaignsSuccess,
    loadListUnaffiliatedCampaigns,
    loadListUnaffiliatedCampaignsFailure,
    loadListUnaffiliatedCampaignsSuccess,
    loadRecommendedCampaigns,
    loadRecommendedCampaignsFailure,
    loadRecommendedCampaignsSuccess, resetCampaign,
    setLoading
} from '../actions/campaigns.actions';
import { CampaignsState, initialState } from '../states/campaigns.state';

const campaignsReducerInternal = createReducer(
    initialState,

    /** Load latest campaigns */
    on( loadLatestCampaigns, ( state ) => {
        return {
            ...state,
            isLoading: true
        };
    } ),
    on( loadLatestCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            latestCampaigns: campaigns,
            isLoading: false
        };
    } ),
    on( loadLatestCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false
        };
    } ),

    /** Count campaign summaries */
    on( countCampaignSummariesSuccess, ( state, { campaignCount } ) => {
        return {
            ...state,
            campaignCount,
        };
    } ),
    on( countCampaignSummariesFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false
        };
    } ),

    /** Apply campaign */
    on( applyCampaign, ( state ) => {
        return {
            ...state,
            isApplyCampaignLoading: true
        };
    } ),
    on( applyCampaignSuccess, ( state, { campaignIds } ) => {
        return {
            ...state,
            applyingCampaignIds: campaignIds,
            isApplyCampaignLoading: false
        };
    } ),
    on( applyCampaignFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isApplyCampaignLoading: false,
            applyingCampaignIds: []
        };
    } ),
    on( applyCampaignCancelled, ( state ) => {
        return {
            ...state,
            isApplyCampaignLoading: false,
            applyingCampaignIds: []
        };
    } ),

    /** Load recommended campaigns */
    on( loadRecommendedCampaigns, ( state ) => {
        return {
            ...state,
            isLoading: true
        };
    } ),
    on( loadRecommendedCampaignsSuccess, ( state, { data } ) => {
        return {
            ...state,
            recommendedCampaigns: data,
            isLoading: false
        };
    } ),
    on( loadRecommendedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false
        };
    } ),

    /** Load list paused campaigns */
    on( loadListUnaffiliatedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListUnaffiliatedCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            unaffiliatedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore: false
        };
    } ),
    on( loadListUnaffiliatedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    /** Load list affiliated campaigns */
    on( loadListAffiliatedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListAffiliatedCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            affiliatedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore: false
        };
    } ),
    on( loadListAffiliatedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    /** Load list applied campaigns */
    on( loadListAppliedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListAppliedCampaignsSuccess, ( state, { campaigns} ) => {
        return {
            ...state,
            appliedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore : false
        };
    } ),
    on( loadListAppliedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    /** Load list paused campaigns */
    on( loadListPausedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListPausedCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            pausedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore: false
        };
    } ),
    on( loadListPausedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    /** Load rejected campaigns */
    on( loadListRejectedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListRejectedCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            rejectedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore: false
        };
    } ),
    on( loadListRejectedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    /** Load list terminated campaigns */
    on( loadListTerminatedCampaigns, ( state, {isLoadingMore} ) => {
        return {
            ...state,
            isLoading: !isLoadingMore,
            isLoadingMore
        };
    } ),
    on( loadListTerminatedCampaignsSuccess, ( state, { campaigns } ) => {
        return {
            ...state,
            terminatedCampaigns: campaigns,
            isLoading: false,
            isLoadingMore: false
        };
    } ),
    on( loadListTerminatedCampaignsFailure, ( state ) => {
        return {
            ...state,
            isFailed: true,
            isLoading: false,
            isLoadingMore: false
        };
    } ),

    on( resetCampaign, ( state ) => {
        return {
            ...state,
            affiliatedCampaigns: [],
            appliedCampaigns: [],
            pausedCampaigns: [],
            rejectedCampaigns: [],
            terminatedCampaigns: [],
            unaffiliatedCampaigns: [],
            isLoading: false,
            isLoadingMore: false,
            isFailed: false
        };
    } ),

    /** Set loading status */
    on( setLoading, ( state, { isLoading } ) => {
        return {
            ...state,
            isLoading
        };
    } )
);

export function campaignsReducer( state: CampaignsState, action: any ) {
    return campaignsReducerInternal( state, action );
}

import { createFeatureSelector, createSelector } from '@ngrx/store';
import { campaignsFeatureKey, CampaignsState } from '../states/campaigns.state';

export const selectCampaignsState = createFeatureSelector<CampaignsState>(campaignsFeatureKey);

export const selectCountCampaignSummaries = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.campaignCount
);

export const selectApplyCampaignSuccess = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.applyingCampaignIds
);

export const selectRecommendedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.recommendedCampaigns
);

export const selectUnaffiliatedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.unaffiliatedCampaigns
);

export const selectAppliedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.appliedCampaigns
);

export const selectAffiliatedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.affiliatedCampaigns
);

export const selectPausedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.pausedCampaigns
);

export const selectRejectedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.rejectedCampaigns
);

export const selectTerminatedCampaigns = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.terminatedCampaigns
);

export const selectIsLoading = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.isLoading
);

export const selectIsLoadingMore = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.isLoadingMore
);

export const selectIsApplyCampaignLoading = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.isApplyCampaignLoading
);

export const selectIsFailed = createSelector(
    selectCampaignsState,
    (state: CampaignsState) => state.isFailed
);

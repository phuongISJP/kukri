import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { Campaign, CampaignCount, RecommendedCampaigns } from '../../shared';

export const campaignsFeatureKey = 'campaigns';

export interface CampaignsState extends EntityState<Campaign> {
    unaffiliatedCampaigns: Campaign[];
    affiliatedCampaigns: Campaign[];
    rejectedCampaigns: Campaign[];
    appliedCampaigns: Campaign[];
    pausedCampaigns: Campaign[];
    terminatedCampaigns: Campaign[];
    latestCampaigns: Campaign[];
    recommendedCampaigns: RecommendedCampaigns;
    campaignCount: CampaignCount;
    applyingCampaignIds: number[];
    isLoading: boolean;
    isLoadingMore: boolean;
    isApplyCampaignLoading: boolean;
    isFailed: boolean;
}

export const adapter: EntityAdapter<Campaign> = createEntityAdapter<Campaign>();

export const initialState: CampaignsState = adapter.getInitialState( {
    unaffiliatedCampaigns: [],
    affiliatedCampaigns: [],
    rejectedCampaigns: [],
    appliedCampaigns: [],
    pausedCampaigns: [],
    terminatedCampaigns: [],
    latestCampaigns: [],
    recommendedCampaigns: new RecommendedCampaigns( [], [], [] ),
    campaignCount: new CampaignCount( 0, 0, 0, 0, 0, 0, 0, 0, 0 ),
    applyingCampaignIds: [],
    isLoading: false,
    isLoadingMore: false,
    isApplyCampaignLoading: false,
    isFailed: false,
} );

import { createAction, props } from '@ngrx/store';
import {
    ApplyCampaignRequest,
    Campaign,
    CampaignCount,
    CampaignListPayload,
    CountCampaignSummariesRequest,
    FindCampaignListRequest,
    RecommendedCampaigns
} from '../../shared';

/** Load Campaigns
 * @returns List of Campaigns
 */
export const loadLatestCampaigns = createAction(
    '[Campaigns] Load Latest Campaigns' );
export const loadLatestCampaignsSuccess = createAction(
    '[Campaigns] Load Latest Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadLatestCampaignsFailure = createAction(
    '[Campaigns] Load Latest Campaigns Failure', props<{ error: any }>() );

/** Count campaign summaries
 * @param CountCampaignSummariesRequest payload  - Request payload
 * @returns Number of campaigns in each type
 */
export const countCampaignSummaries = createAction(
    '[Campaigns] Count Campaign Summaries', props<CountCampaignSummariesRequest>() );
export const countCampaignSummariesSuccess = createAction(
    '[Campaigns] Count Campaign Summaries Success', props<{ campaignCount: CampaignCount }>() );
export const countCampaignSummariesFailure = createAction(
    '[Campaigns] Count Campaign Summaries Failure', props<{ error: any }>() );

/** Apply campaign
 * @param ApplyCampaignRequest payload  - Request payload
 * @returns Campaign Ids
 */
export const applyCampaign = createAction(
    '[Campaigns] Apply Campaign', props<ApplyCampaignRequest>() );
export const applyCampaignSuccess = createAction(
    '[Campaigns] Apply Campaign Success', props<{ campaignIds: number[] }>() );
export const applyCampaignFailure = createAction(
    '[Campaigns] Apply Campaign Failure', props<{ error: any }>() );
export const cancelApplyCampaign = createAction(
    '[Campaigns] Cancel Apply Campaign' );
export const applyCampaignCancelled = createAction(
    '[Campaigns] Apply Campaign Cancelled' );

/** Load Recommended (Featured + Top + Fastest Growing)  Campaigns
 * @param FindCampaignListRequest payload  - Request payload
 * @returns Recommended Campaigns
 */
export const loadRecommendedCampaigns = createAction(
    '[Campaigns] Load Recommended (Featured + Top + Fastest Growing)  Campaigns', props<FindCampaignListRequest>() );
export const loadRecommendedCampaignsSuccess = createAction(
    '[Campaigns] Load Recommended Campaigns Success', props<{ data: RecommendedCampaigns }>() );
export const loadRecommendedCampaignsFailure = createAction(
    '[Campaigns] Load Recommended Campaigns Failure', props<{ error: any }>() );

/** Load List of Unaffiliated Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Unaffiliated Campaigns
 */
export const loadListUnaffiliatedCampaigns = createAction(
    '[Campaigns] List Unaffiliated Campaigns', props<CampaignListPayload>() );
export const loadListUnaffiliatedCampaignsSuccess = createAction(
    '[Campaigns] List Unaffiliated Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListUnaffiliatedCampaignsFailure = createAction(
    '[Campaigns] List Unaffiliated Campaigns Failure', props<{ error: any }>() );

/** Load List of Affiliated Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Affiliated Campaigns
 */
export const loadListAffiliatedCampaigns = createAction(
    '[Campaigns] List Affiliated Campaigns', props<CampaignListPayload>() );
export const loadListAffiliatedCampaignsSuccess = createAction(
    '[Campaigns] List Affiliated Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListAffiliatedCampaignsFailure = createAction(
    '[Campaigns] List Affiliated Campaigns Failure', props<{ error: any }>() );

/** Load List of Rejected Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Rejected Campaigns
 */
export const loadListRejectedCampaigns = createAction(
    '[Campaigns] List Rejected Campaigns', props<CampaignListPayload>() );
export const loadListRejectedCampaignsSuccess = createAction(
    '[Campaigns] List Rejected Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListRejectedCampaignsFailure = createAction(
    '[Campaigns] List Rejected Campaigns Failure', props<{ error: any }>() );

/** Load List of Applied Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Applied Campaigns
 */
export const loadListAppliedCampaigns = createAction(
    '[Campaigns] List Applied Campaigns', props<CampaignListPayload>() );
export const loadListAppliedCampaignsSuccess = createAction(
    '[Campaigns] List Applied Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListAppliedCampaignsFailure = createAction(
    '[Campaigns] List Applied Campaigns Failure', props<{ error: any }>() );

/** Load List of Paused Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Paused Campaigns
 */
export const loadListPausedCampaigns = createAction(
    '[Campaigns] List Paused Campaigns', props<CampaignListPayload>() );
export const loadListPausedCampaignsSuccess = createAction(
    '[Campaigns] List Paused Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListPausedCampaignsFailure = createAction(
    '[Campaigns] List Paused Campaigns Failure', props<{ error: any }>() );

/** Load List of Terminated Campaigns
 * @param CampaignListPayload payload  - Request payload
 * @returns List of Terminated Campaigns
 */
export const loadListTerminatedCampaigns = createAction(
    '[Campaigns] List Terminated Campaigns', props<CampaignListPayload>() );
export const loadListTerminatedCampaignsSuccess = createAction(
    '[Campaigns] List Terminated Campaigns Success', props<{ campaigns: Campaign[] }>() );
export const loadListTerminatedCampaignsFailure = createAction(
    '[Campaigns] List Terminated Campaigns Failure', props<{ error: any }>() );

export const resetCampaign = createAction(
    '[Campaigns] List Terminated Campaigns Success' );

/** Set loading state
 * @param boolean payload  - Loading state
 */
export const setLoading = createAction(
    '[Campaigns] Set Loading', props<{ isLoading: boolean }>() );

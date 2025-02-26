import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CampaignService, RecommendedCampaigns } from '../../shared';
import { catchError, map, mergeMap, takeUntil } from 'rxjs/operators';
import { of, Subject } from 'rxjs';
import {
    applyCampaign,
    applyCampaignCancelled,
    applyCampaignFailure,
    applyCampaignSuccess,
    cancelApplyCampaign,
    countCampaignSummaries,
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
    loadRecommendedCampaignsSuccess
} from '../actions/campaigns.actions';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Injectable()
export class CampaignsEffects {
    private willCancelApplyCampaign$ = new Subject<void>();
    constructor( private actions$: Actions, private campaignServices: CampaignService ) {
    }

    loadLatestCampaigns$ = createEffect( () =>
        this.actions$.pipe(
            ofType( loadLatestCampaigns ),
            mergeMap( () =>
                this.campaignServices.getLatestCampaigns().pipe(
                    map( ( data ) => loadLatestCampaignsSuccess( { campaigns: data } ) ),
                    catchError( ( error: any ) => of( loadLatestCampaignsFailure( { error } ) ) )
                )
            )
        )
    );

    countCampaignSummaries$ = createEffect( () => this.actions$.pipe(
        ofType( countCampaignSummaries ),
        mergeMap( ( payload ) =>
            this.campaignServices.countCampaignSummaries( payload ).pipe(
                map( ( campaignCount ) => countCampaignSummariesSuccess( { campaignCount } ) ),
                catchError( ( error: any ) => of( countCampaignSummariesFailure( { error } ) ) )
            )
        )
    ) );

    applyCampaign$ = createEffect( () => this.actions$.pipe(
        ofType( applyCampaign ),
        mergeMap( ( payload ) =>
            this.campaignServices.applyCampaignsAndGetResponseStatus( payload ).pipe(
                map( () => applyCampaignSuccess( { campaignIds: payload.campaignIds } ) ),
                catchError( ( error: any ) => of( applyCampaignFailure( { error } ) ) ),
                takeUntil(this.cancelApplyCampaign$)
            )
        )
    ) );
    cancelApplyCampaign$ = createEffect(() => this.actions$.pipe(
        ofType(cancelApplyCampaign),
        map(() => {
            this.willCancelApplyCampaign$.next();
            return applyCampaignCancelled();
        })
    ));

    loadRecommendedCampaigns$ = createEffect( () =>
        this.actions$.pipe(
            ofType( loadRecommendedCampaigns ),
            mergeMap( ( payload ) =>
                forkJoin( [
                    this.campaignServices.listFeaturedCampaigns( payload ),
                    this.campaignServices.listTopCampaigns( payload ),
                    this.campaignServices.listFastestGrowingCampaigns( payload ),
                ] ).pipe(
                    map( ( [featuredCampaigns, topCampaigns, fastestCampaigns] ) =>
                        loadRecommendedCampaignsSuccess( {
                            data: new RecommendedCampaigns( featuredCampaigns, topCampaigns, fastestCampaigns )
                        } )
                    ),
                    catchError( error => of( loadRecommendedCampaignsFailure( { error } ) ) )
                )
            )
        )
    );

    loadListUnaffiliatedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListUnaffiliatedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listUnaffiliatedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListUnaffiliatedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListUnaffiliatedCampaignsFailure( { error } ) )
                )
            )
        )
    ) );

    loadListAppliedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListAppliedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listAppliedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListAppliedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListAppliedCampaignsFailure( { error } ) )
                )
            )
        )
    ) );

    loadListAffiliatedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListAffiliatedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listAffiliatedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListAffiliatedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListAffiliatedCampaignsFailure( { error } ) )
                )
            )
        )
    ) );

    loadListRejectedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListRejectedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listRejectedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListRejectedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListRejectedCampaignsFailure( { error } ) )
                )
            )
        )
    ) );

    loadListPausedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListPausedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listPausedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListPausedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListPausedCampaignsFailure( { error } ) )
                )
            )
        )
    ) );

    loadListTerminatedCampaigns$ = createEffect( () => this.actions$.pipe(
        ofType( loadListTerminatedCampaigns ),
        mergeMap( ( payload ) =>
            this.campaignServices.listTerminatedCampaigns( payload.conditions ).pipe(
                map( ( data ) => loadListTerminatedCampaignsSuccess( { campaigns: data } ) ),
                catchError( ( error: any ) => of( loadListTerminatedCampaignsFailure( { error } ) ) )
            )
        )
    ) );

}


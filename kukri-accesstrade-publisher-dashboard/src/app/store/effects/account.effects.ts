import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { PublisherAccountService } from '../../shared';
import { catchError, map, mergeMap } from 'rxjs/operators';
import {
    accountDetailsSuccess,
    accountSettingsCheckingFailure,
    accountSettingsCheckingSuccess,
    loadAccountDetails,
    loadAccountSettingChecking,
    loadPublisherCurrency,
    publisherCurrencyFailure,
    publisherCurrencySuccess,
} from '../actions/account.actions';
import { of } from 'rxjs';

@Injectable()
export class AccountEffects {
    constructor( private actions$: Actions, private publisherAccountService: PublisherAccountService ) {
    }

    accountSettingChecking$ = createEffect( () =>
        this.actions$.pipe(
            ofType( loadAccountSettingChecking ),
            mergeMap( () =>
                this.publisherAccountService.accountSettingsChecking().pipe(
                    map( ( data ) => accountSettingsCheckingSuccess( data ) ),
                    catchError( ( error: any ) => of( accountSettingsCheckingFailure( { error } ) ) )
                )
            )
        )
    );

    accountDetails$ = createEffect( () => this.actions$.pipe(
        ofType( loadAccountDetails ),
        mergeMap( () => this.publisherAccountService.getAccount().pipe(
            map( ( data ) => accountDetailsSuccess( data ) ),
            catchError( ( error: any ) => of( accountSettingsCheckingFailure( { error } ) ) )
        ) )
    ) );

    getPublisherCurrency$ = createEffect( () => this.actions$.pipe(
        ofType( loadPublisherCurrency ),
        mergeMap( () => this.publisherAccountService.getCurrency().pipe(
            map( ( data ) => publisherCurrencySuccess( { currency: data } ) ),
            catchError( ( error: any ) => of( publisherCurrencyFailure( { error } ) ) )
        ) )
    ) );
}

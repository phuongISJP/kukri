import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CountryService } from '../../shared';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';
import {
    checkIsLegacyPublisherIdentificationDataEnabled,
    checkIsLegacyPublisherIdentificationDataEnabledFailure,
    checkIsLegacyPublisherIdentificationDataEnabledSuccess
} from '../actions/country.actions';

@Injectable()
export class CountryEffects {
    constructor( private actions$: Actions, private countryService: CountryService ) {
    }

    IsLegacyPublisherIdentificationDataEnabledChecking$ = createEffect( () =>
        this.actions$.pipe(
            ofType( checkIsLegacyPublisherIdentificationDataEnabled ),
            mergeMap( () =>
                this.countryService.isLegacyPublisherIdentificationDataEnabled().pipe(
                    map( ( enabled ) => checkIsLegacyPublisherIdentificationDataEnabledSuccess( { enabled } ) ),
                    catchError( ( error: any ) => of( checkIsLegacyPublisherIdentificationDataEnabledFailure( { error } ) ) )
                )
            )
        )
    );
}

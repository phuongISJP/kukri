import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { SiteService } from '../../shared';
import { catchError, map, mergeMap } from 'rxjs/operators';
import {
    deleteProperty,
    loadProperties,
    propertiesLoadFailed,
    propertiesLoadSuccess,
    propertyDeleteFailed,
    propertyDeleteSuccess, propertyUpsertFailed, propertyUpsertSuccess, upsertProperty
} from '../actions/properties.actions';
import { of } from 'rxjs';

@Injectable()
export class PropertiesEffects {
    constructor( private actions$: Actions, private siteServices: SiteService ) {
    }

    loadProperties$ = createEffect( () => this.actions$.pipe(
        ofType( loadProperties ),
        mergeMap( () => this.siteServices.listSites().pipe(
            map( ( properties ) => propertiesLoadSuccess( { properties } ) ),
            catchError( ( error ) => of( propertiesLoadFailed( { error } ) ) )
        ) )
    ) );

    upsertProperty$ = createEffect( () => this.actions$.pipe(
        ofType( upsertProperty ),
        mergeMap( ( { property } ) => this.siteServices.upsertProperty( property ).pipe(
            map( ( { id } ) => propertyUpsertSuccess( { id, property } ) ),
            catchError( ( error ) => of( propertyUpsertFailed( { error } ) ) )
        ) )
    ) );

    deleteProperty$ = createEffect( () => this.actions$.pipe(
        ofType( deleteProperty ),
        mergeMap( ( { propertyId } ) => this.siteServices.deleteSite( propertyId ).pipe(
            map( () => propertyDeleteSuccess( { propertyId } ) ),
            catchError( ( error ) => of( propertyDeleteFailed( { error } ) ) )
        ) )
    ) );
}

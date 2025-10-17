import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { ApiService } from '../../shared/services/common/api.service';
import { sessionStorageName } from '../../shared/constants/local-storage';
import { SessionFilterPreferences } from '../../shared/models/reports/conversion-report/filter-preferences.model';
import * as FilterPreferencesActions from '../actions/filter-preferences.actions';
import {ReportType} from "src/app";

@Injectable()
export class FilterPreferencesEffects {

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

  loadFilterPreferences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FilterPreferencesActions.loadFilterPreferences),
      switchMap(({ reportType }) =>
        this.apiService.getData(`/v1/publishers/me/field-preferences?reportType=${reportType}`).pipe(
          map((response: any) => {
            const fieldNames = response?.selectedFields || [];
            return FilterPreferencesActions.loadFilterPreferencesSuccess({ fieldNames });
          }),
          catchError((error) => {
            console.error('Failed to load filter preferences:', error);
            return of(FilterPreferencesActions.loadFilterPreferencesFailure({
              error: error.message || 'Failed to load filter preferences'
            }));
          })
        )
      )
    )
  );

  updateFilterPreferences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FilterPreferencesActions.updateFilterPreferences),
      switchMap(({ reportType, fieldNames }) =>
        this.apiService.putDataAndExtractResult('/v1/publishers/me/field-preferences', { 
          reportType, 
          selectedFields: fieldNames 
        }).pipe(
          map((success: boolean) => {
            if (success) {
              return FilterPreferencesActions.updateFilterPreferencesSuccess({ fieldNames });
            } else {
              return FilterPreferencesActions.updateFilterPreferencesFailure({
                error: 'Failed to update filter preferences'
              });
            }
          }),
          catchError((error) => {
            console.error('Failed to update filter preferences:', error);
            return of(FilterPreferencesActions.updateFilterPreferencesFailure({
              error: error.message || 'Failed to update filter preferences'
            }));
          })
        )
      )
    )
  );


  deleteFilterPreferences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FilterPreferencesActions.deleteFilterPreferences),
      switchMap(({ reportType }) =>
        this.apiService.deleteData(`/v1/publishers/me/field-preferences?reportType=${reportType}`).pipe(
          map((success: boolean) => {
            if (success) {
              return FilterPreferencesActions.deleteFilterPreferencesSuccess();
            } else {
              return FilterPreferencesActions.deleteFilterPreferencesFailure({
                error: 'Failed to delete filter preferences'
              });
            }
          }),
          catchError((error) => {
            console.error('Failed to delete filter preferences:', error);
            return of(FilterPreferencesActions.deleteFilterPreferencesFailure({
              error: error.message || 'Failed to delete filter preferences'
            }));
          })
        )
      )
    )
  );

  clearFilterPreferences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FilterPreferencesActions.clearFilterPreferences),
      map(() => {
        return FilterPreferencesActions.clearFilterPreferencesSuccess();
      })
    )
  );

  clearFiltersButtonClicked$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FilterPreferencesActions.clearFiltersButtonClicked),
      switchMap(() =>
        this.apiService.getData(`/v1/publishers/me/field-preferences?reportType=${ReportType.CONVERSION_REPORT}`).pipe(
          switchMap((response: any) => {
            const serverFieldNames = response?.selectedFields || [];
            const shouldShow = serverFieldNames.length > 0;
            return [
              FilterPreferencesActions.setShouldShowSaveFilter({ shouldShow }),
            ];
          }),
          catchError((error) => {
            console.error('Failed to load filter preferences after clear:', error);
            return of(FilterPreferencesActions.loadFilterPreferencesFailure({
              error: error.message || 'Failed to load filter preferences after clear'
            }));
          })
        )
      )
    )
  );

  updateSessionStorage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        FilterPreferencesActions.updateFilterPreferencesSuccess,
        FilterPreferencesActions.loadFilterPreferencesSuccess,
        FilterPreferencesActions.updateSessionStorage
      ),
      tap(({ fieldNames }) => {
        try {
          const sessionData: SessionFilterPreferences = {
            fieldNames,
            lastUpdated: new Date().toISOString()
          };
          sessionStorage.setItem(
            sessionStorageName.campaignConversionFilterTabsKey,
            JSON.stringify(sessionData)
          );
        } catch (error) {
          console.error('Failed to update session storage:', error);
        }
      })
    ),
    { dispatch: false }
  );

  clearSessionStorage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        FilterPreferencesActions.clearFilterPreferencesSuccess,
        FilterPreferencesActions.deleteFilterPreferencesSuccess,
        FilterPreferencesActions.clearSessionStorage
      ),
      tap(() => {
        try {
          sessionStorage.removeItem(sessionStorageName.campaignConversionFilterTabsKey);
        } catch (error) {
          console.error('Failed to clear session storage:', error);
        }
      })
    ),
    { dispatch: false }
  );
}

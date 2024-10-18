import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';

import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

import { AppState } from '../../store/app.state';
import { selectIsLoadingLargeReport } from '../../store/selectors/report.selectors';
import { ConfirmDialogComponent } from '../components';
import { cancel, reportLeave } from '../constants';

export interface CanComponentDeactivate {
  canDeactivate: () => Observable<boolean> | Promise<boolean> | boolean;
}

@Injectable({
  providedIn: 'root',
})
export class LargeReportGuard implements CanDeactivate<CanComponentDeactivate> {

  constructor(private dialog: MatDialog, private store: Store<AppState>) {}

  canDeactivate(component: CanComponentDeactivate): Observable<boolean> | boolean {
    return this.store.select(selectIsLoadingLargeReport).pipe(
      switchMap(isLoadingLargeReport => {
        if (!isLoadingLargeReport) {
          return of(true);
        }

        const dialogConfig = {
          data: {
            title: reportLeave.title,
            description: reportLeave.description,
            cancelText: cancel,
            confirmText: reportLeave.leave,
          },
          width: '450px',
        };
        const dialogRef = this.dialog.open(ConfirmDialogComponent, dialogConfig);
        return dialogRef.afterClosed();
      })
    );
  }
}

import { inject, TestBed } from '@angular/core/testing';
import { PasswordBlockComponent, UpdatePasswordDialogComponent } from '../../../../../app/dashboard/account-settings';
import { MatDialog } from '@angular/material/dialog';
import { of } from "rxjs";
import { AppState } from "../../../../../app/store/app.state";
import { Store } from "@ngrx/store";
import { updatePasswordSuccess } from "../../../../../app/store/actions/account.actions";

class MockMatDialog {
    open() {
    }
}

class MockStore {
    select() {
    }
    dispatch() {}
}

describe( 'PasswordBlockComponent Test', () => {
    let underTest: PasswordBlockComponent;
    const mockMatDialog = new MockMatDialog();
    const mockStore = new MockStore();

    beforeEach( async () => {
        await TestBed.configureTestingModule( {
            providers: [
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: Store, useValue: mockStore }
            ]
        } );
    } );

    beforeEach( inject( [MatDialog, Store],
        (
            dialog: MatDialog,
            store: Store<AppState>,
        ) => {
            underTest = new PasswordBlockComponent( dialog, store );
        } ) );

    it('Method ngOnInit SHOULD update updatedPasswordOn WHEN accountDetails are present', () => {
        // given
        const accountDetails = { updatedPasswordOn: '2023-10-01' };
        spyOn(mockStore, 'select').and.returnValue(of({ accountDetails }));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.updatedPasswordOn).toBe('2023-10-01');
    });

    it('Method ngOnInit SHOULD not update updatedPasswordOn WHEN accountDetails are not present', () => {
        // given
        spyOn(mockStore, 'select').and.returnValue(of({ accountDetails: null }));

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.updatedPasswordOn).toBeUndefined();
    });

    it('Method openEditPasswordDialog SHOULD open dialog with correct configuration and dispatch updatePasswordSuccess WHEN dialog is closed with isPasswordUpdated true', () => {
        // given
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(mockMatDialog, 'open').and.returnValue(dialogRef);
        spyOn(mockStore, 'dispatch').and.stub();
        dialogRef.afterClosed.and.returnValue(of(true));

        // when
        underTest.openEditPasswordDialog();

        // then
        expect(mockMatDialog.open).toHaveBeenCalledWith(UpdatePasswordDialogComponent, {
            width: '450px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog',
        });
        expect(mockStore.dispatch).toHaveBeenCalledWith(updatePasswordSuccess());
    });

    it('Method openEditPasswordDialog SHOULD open dialog with correct configuration and not dispatch updatePasswordSuccess WHEN dialog is closed with isPasswordUpdated false', () => {
        // given
        const dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        spyOn(mockMatDialog, 'open').and.returnValue(dialogRef);
        spyOn(mockStore, 'dispatch').and.stub();
        dialogRef.afterClosed.and.returnValue(of(false));

        // when
        underTest.openEditPasswordDialog();

        // then
        expect(mockMatDialog.open).toHaveBeenCalledWith(UpdatePasswordDialogComponent, {
            width: '450px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog',
        });
        expect(mockStore.dispatch).not.toHaveBeenCalled();
    });

} );

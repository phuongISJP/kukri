import { inject, TestBed } from '@angular/core/testing';
import { PasswordBlockComponent, UpdatePasswordDialogComponent } from '../../../../../app/dashboard/account-settings';
import { MatDialog } from '@angular/material/dialog';

class MockMatDialog {
    open() {
    }
}

describe( 'PasswordBlockComponent Test', () => {
    let underTest: PasswordBlockComponent;
    const mockMatDialog = new MockMatDialog();

    beforeEach( async () => {
        await TestBed.configureTestingModule( {
            providers: [
                { provide: MatDialog, useValue: mockMatDialog },
            ]
        } );
    } );

    beforeEach( inject( [MatDialog],
        (
            dialog: MatDialog,
        ) => {
            underTest = new PasswordBlockComponent( dialog );
        } ) );

    it( 'Method openEditPasswordDialog SHOULD open dialog  WHEN called', () => {
        // given
        spyOn( mockMatDialog, 'open' ).and.callThrough();

        // when
        underTest.openEditPasswordDialog();

        // then
        expect( mockMatDialog.open ).toHaveBeenCalledWith( UpdatePasswordDialogComponent, {
            width: '450px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog',
        } );
    } );

} );

import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UpdatePasswordDialogComponent } from './update-password-dialog/update-password-dialog.component';


@Component( {
    selector: 'app-password-block',
    templateUrl: 'password-block.component.html',
    styleUrls: ['password-block.component.scss']
} )

export class PasswordBlockComponent {
    constructor(
        private dialog: MatDialog,
    ) {
    }

    openEditPasswordDialog() {
        const config = {
            width: '450px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog'
        };
        this.dialog.open( UpdatePasswordDialogComponent, config );
    }
}

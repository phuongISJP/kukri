import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {
    UpdatePasswordDialogComponent
} from './update-password-dialog/update-password-dialog.component';
import { AppState } from "../../../../store/app.state";
import { Store } from "@ngrx/store";
import { selectAccountDetails } from "../../../../store/selectors/account.selectors";
import { Subscription } from "rxjs/Subscription";
import { updatePasswordSuccess } from "../../../../store/actions/account.actions";


@Component( {
    selector: 'app-password-block',
    templateUrl: 'password-block.component.html',
    styleUrls: ['password-block.component.scss']
} )

export class PasswordBlockComponent implements OnInit, OnDestroy{
    @Input() updatedPasswordOn: string;
    subscriptions: Subscription[] = [];
    constructor(
        private dialog: MatDialog,
        private store: Store<AppState>
    ) {
    }

    ngOnInit(): void {
        this.subscriptions.push(
            this.store.select( selectAccountDetails ).subscribe( ( { accountDetails } ) => {
                if ( accountDetails ) {
                    this.updatedPasswordOn = accountDetails.updatedPasswordOn;
                }
            } )
        );
    }

    ngOnDestroy(): void {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    openEditPasswordDialog() {
        const config = {
            width: '450px',
            disableClose: true,
            panelClass: 'flexible-screen-dialog'
        };
        const dialogRef = this.dialog.open( UpdatePasswordDialogComponent, config );
        dialogRef.afterClosed().subscribe( ( isPasswordUpdated: boolean ) => {
            if ( isPasswordUpdated ) {
                this.store.dispatch( updatePasswordSuccess() );
            }
        } );
    }
}

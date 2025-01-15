import { Component, EventEmitter, HostListener, OnInit, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { AccountTabPath } from '../../constants';
import { selectAccountDetails, selectAccountSettingChecking } from '../../../store/selectors/account.selectors';
import { loadAccountDetails, loadAccountSettingChecking } from '../../../store/actions/account.actions';
import { Router } from '@angular/router';
import { AppState } from '../../../store/app.state';
import { checkIsLegacyPublisherIdentificationDataEnabled } from '../../../store/actions/country.actions';
import { detectDeviceType } from '../../../store/actions/devices.actions';

@Component( {
    selector: 'header-account-menu',
    templateUrl: './header-account-menu.component.html',
    styleUrls: ['./header-account-menu.component.scss']
} )
export class HeaderAccountMenuComponent implements OnInit {
    @Output() openAccountMenu: EventEmitter<any> = new EventEmitter();
    isBankAccountRequired: boolean = false;
    email: string;
    name: string;
    firstLetter: string;
    account: any;
    protected readonly AccountTabPath = AccountTabPath;

    constructor(
        private store: Store<AppState>,
        private router: Router
    ) {
    }

    ngOnInit(): void {
        this.store.dispatch( loadAccountSettingChecking() );
        this.store.dispatch( loadAccountDetails() );
        this.store.dispatch( checkIsLegacyPublisherIdentificationDataEnabled() );
        this.store.dispatch( detectDeviceType() );

        this.store.select( selectAccountSettingChecking ).subscribe( response => {
            if (response) {
                this.isBankAccountRequired = !response.isBankAccountValid;
            }
        } );

        this.store.select( selectAccountDetails ).subscribe( account => {
            if ( account && account.accountDetails ) {
                this.account = account.accountDetails;
                this.email = this.account.email || this.account.contactEmail;
                this.name = this.account.firstName || this.account.companyName || this.account.contactFirstName;
                this.firstLetter = this.name && this.name.trim().charAt( 0 );
            }
        } );
    }

    openMenu() {
        if ( window.innerWidth < 768 ) {
            this.openAccountMenu.emit( true );
        }
    }

    logout() {
        this.router.navigate( ['/sign-in'] );
    }

    @HostListener( 'document:click', ['$event'] )
    onClick( event: MouseEvent ) {
        const element = document.getElementById( 'account-menu-wrapper' );
        const isOutsideClick = element && !element.contains( event.target as Node );

        if ( isOutsideClick ) {
            this.openAccountMenu.emit( false );
        }

        document.querySelectorAll( '.menu-list' ).forEach( item => {
            if ( item.contains( event.target as Node ) ) {
                this.openAccountMenu.emit( false );
            }
        } );
    }
}

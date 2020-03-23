import { DOCUMENT } from '@angular/common';
import { Component, HostListener, Inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from '../../../shared/models';

declare var $: any;

@Component( {
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {

    @Input() customClass = '';
    @Input() selectedPage = 'Home';

    menus: MenuItem[] = [
        new MenuItem( 'Home', 'ti-home', '/dashboard', false ),
        new MenuItem( 'Announcement', 'ti-announcement', '/dashboard/tbd', false ),
        new MenuItem( 'Chart', 'ti-bar-chart', '/dashboard/reports', false ),
        new MenuItem( 'User', 'ti-user', '/dashboard/bank-account', true )
    ];

    constructor( @Inject( DOCUMENT ) private document: Document, private router: Router ) {
    }

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    @HostListener( 'window:scroll', [] )
    onWindowScroll() {
        const pageYOffset = window.pageYOffset || this.document.documentElement.scrollTop || this.document.body.scrollTop || 0;
        if ( pageYOffset >= 100 ) {
            this.document.getElementById( 'sticky' ).classList.add( 'fixed' );
        } else {
            this.document.getElementById( 'sticky' ).classList.remove( 'fixed' );
        }
    }
}

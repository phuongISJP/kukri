import { DOCUMENT } from "@angular/common";
import { AfterViewInit, Component, HostListener, Inject } from '@angular/core';
import { Router } from '@angular/router';
declare var $: any;

@Component( {
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {

    showSearchOverlay = false;

    constructor( @Inject( DOCUMENT ) private document: Document, private router: Router  ) {
    }

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }

    public closeSearch() {
        this.showSearchOverlay = false;
    }

    @HostListener( "window:scroll", [] )
    onWindowScroll() {
        let number = window.pageYOffset || this.document.documentElement.scrollTop || this.document.body.scrollTop || 0;
        if ( number >= 100 ) {
            this.document.getElementById( "sticky" ).classList.add( 'fixed' );
        } else {
            this.document.getElementById( "sticky" ).classList.remove( 'fixed' );
        }
    }
}

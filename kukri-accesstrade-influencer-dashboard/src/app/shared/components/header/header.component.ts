import { DOCUMENT } from "@angular/common";
import { AfterViewInit, Component, HostListener, Inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from '../../../shared/models';
declare var $: any;

@Component( {
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent {

    @Input() customClass: string = '';
    @Input() isUserBadge: boolean;
    selectedPage: string = '';
    @Input( 'selectedPage' )
    set setSelectedPage( selectedPage: string ) {
        this.selectedPage = selectedPage;
    };

    menuSelector: MenuItem[] = [];

    constructor( @Inject( DOCUMENT ) private document: Document, private router: Router ) {
    }

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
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
    ngOnInit() {
        this.menuSelector = [new MenuItem( 'Home', 'ti-home', '/dashboard', false, this.selectedPage == 'Home' ? 'selected' : '' ),
        new MenuItem( 'Announcement', 'ti-announcement', '/dashboard/tbd', false, this.selectedPage == 'Announcement' ? 'selected' : '' ),
        new MenuItem( 'Chart', 'ti-bar-chart', '/dashboard/reports', false, this.selectedPage == 'Chart' ? 'selected' : '' ),
        new MenuItem( 'User', 'ti-user', '/dashboard/bank-account', true, this.selectedPage == 'User' ? 'selected' : '' )];
    }
}

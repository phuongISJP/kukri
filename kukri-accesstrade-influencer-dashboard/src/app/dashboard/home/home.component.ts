import { AfterViewChecked, Component, Inject, OnInit } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component'
import { Router, Scroll } from '@angular/router';
import { DOCUMENT, ViewportScroller, Location } from '@angular/common';
import { SESSION_STORAGE } from '../../shared/services/common/session-storage.service';
import { WINDOW } from '../../shared/services/common/window.service';
import { filter, map, pairwise, tap, throttleTime } from 'rxjs/operators';
import { fromEvent } from 'rxjs';
@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css']
})

export class HomeComponent extends BaseComponent implements OnInit, AfterViewChecked {
    public loading = false;
    public loaded = false;
    public scrolled = false;

    private scrollY = 0;
    private page = 1;
    private limit = 20;
    constructor(
        private router: Router,
        private scroller: ViewportScroller,
        public location: Location,
        @Inject( SESSION_STORAGE ) private sessionStorage: Storage,
        @Inject( DOCUMENT ) private document: Document,
        @Inject( WINDOW ) private window: Window
    ) {
        super();
        this.router.events.pipe(
            filter( e => e instanceof Scroll ),
            map( e => e as Scroll ),
            map( scroll => ( scroll.position || [0, 0] )[1] )
        ).subscribe( scrollY => {
            this.scrollY = scrollY;
        });

        fromEvent( this.window, 'scroll' ).pipe(
            filter(() => this.loaded ),
            map((): number => this.window.scrollY ),
            pairwise(),
            filter(( [prev, curr]: [number, number] ) => curr > prev ),
            map((): boolean => ( this.window.innerHeight + this.window.scrollY ) >= this.document.body.offsetHeight - this.window.innerHeight / 3 ),
            filter( almostScrolledDown => almostScrolledDown ),
            throttleTime( 3000 ),
            tap(() => console.log( 'Almost scrolled down' ) )
        ).subscribe(() => this.more() );
    }
    ngOnInit() {
        this.showLoader();
        setTimeout(() => this.hideLoader(), 1000 );
        if ( this.sessionPage === 1 ) {
            this.fetch();
        } else {
            this.fetch( this.sessionPage * this.limit );
            this.page = this.sessionPage;
        }
    }
    public ngAfterViewChecked(): void {
        // POI: scroll once when content is loaded
        const shouldScroll = this.scrollY && this.loaded && !this.scrolled;
        if ( shouldScroll ) {
            this.scroller.scrollToPosition( [0, this.scrollY] );
            this.scrolled = true;
        }
    }

    private fetch( rows?: number ) {
                this.loading = true;
                this.loading = false;
                this.loaded = true;
    }

    public more() {
        this.page += 1;
        this.sessionPage = this.page;
        // this.scrollY = this.scroller.getScrollPosition()[1]; // POI: without this second+ more click will jump up
        this.fetch();
    }
    private get sessionPage(): number {
        return parseInt( this.sessionStorage.getItem( 'infinite_page' ) || '1', 10 );
    }

    private set sessionPage( num: number ) {
        this.sessionStorage.setItem( 'infinite_page', num.toString() );
    }
}

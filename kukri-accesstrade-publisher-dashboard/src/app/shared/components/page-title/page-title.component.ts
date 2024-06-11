import { Component, Input, OnChanges, OnInit, SimpleChanges } from "@angular/core";
import { PagesService } from "../../services";
import { NavigationEnd, Router } from "@angular/router";

@Component( {
    selector: 'at-page-title',
    templateUrl: 'page-title.component.html',
    styleUrls: ['page-title.component.scss']
} )
export class PageTitleComponent implements OnInit {
    @Input() title: string;
    @Input() isShowPayment = false;

    constructor(
        private pageService: PagesService,
        private router: Router
    ) {
        this.router.events.subscribe( ( event ) => {
            if ( event instanceof NavigationEnd ) {
                this.isShowPayment = event.url.includes( '/account-settings/bank-account' );
            }
        } );
    }

    ngOnInit() {
        this.pageService.pageTitle$.subscribe( ( title ) => {
            this.title = title;
        } );
    }

    protected readonly window = window;
}

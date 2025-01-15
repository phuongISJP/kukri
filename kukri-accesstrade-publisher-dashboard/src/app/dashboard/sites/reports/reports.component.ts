import { Component } from '@angular/core';
import { PagesService } from "../../../shared";

@Component( {
    templateUrl: 'reports.component.html'
} )

export class ReportsComponent {
    constructor(
        private pageService: PagesService,
    ) {
        this.pageService.pageTitle.next( 'Reports' );
    }
}
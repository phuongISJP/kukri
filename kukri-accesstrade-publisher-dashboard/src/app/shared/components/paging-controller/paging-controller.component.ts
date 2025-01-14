import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component( {
    selector: 'app-paging-controller',
    templateUrl: './paging-controller.component.html',
    styleUrls: ['./paging-controller.component.scss']
} )
export class PagingControllerComponent implements OnInit {
    @Input() currentPage!: number;
    @Input() totalPages!: number;
    @Output() pageChange = new EventEmitter<number>();
    pageNumber = 1;

    constructor() {
    }

    ngOnInit() {
    }

    onPageChange( page: number ) {
        this.pageChange.emit( page );
    }

    nextPage( $event: MouseEvent ) {
        if ( this.currentPage < this.totalPages ) {
            this.currentPage = this.currentPage + 1;
        } else {
            this.currentPage = 1;
        }
        this.setPage( this.currentPage );
    }

    previousPage( $event: MouseEvent ) {
        if ( this.currentPage > 1 ) {
            this.currentPage = this.currentPage - 1;
        } else {
            this.currentPage = this.totalPages;
        }
        this.setPage( this.currentPage );
    }

    setPage( page: number ) {
        this.currentPage = page ;
        this.pageNumber = page - 1;
        this.onPageChange( this.pageNumber );
    }
}

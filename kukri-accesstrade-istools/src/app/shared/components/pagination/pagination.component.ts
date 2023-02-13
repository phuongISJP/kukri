import { Component, EventEmitter, Input, Output } from '@angular/core';

const firstPageNumber: number = 1;
const maxDisplayedPageCount: number = 10;
@Component( {
    selector: 'ng-pagination',
    templateUrl: 'pagination.component.html'
} )
export class PaginationComponent {
    @Input( 'first-text' ) firstText: string;
    @Input( 'last-text' ) lastText: string;
    @Input( 'totalItems' ) set updateTotalItems( totalItems: number ) {
        this.totalItems = totalItems;
        this.setCurrentPage( firstPageNumber );
    };

    @Input( 'currentPage' )
    set initCurrentPage( currentPage: number) {
        this.setCurrentPage( currentPage );
    }

    @Input( 'maxSize' )
    set setPageSize( maxSize: number ) {
        this.pageSize = maxSize;
        this.setCurrentPage( this.currentPage ? this.currentPage : firstPageNumber );
    };

    @Output( 'pageChanged' ) pageChanged = new EventEmitter();
    currentPage: number;
    pageList: Array<number> = [];
    private totalItems: number;
    private pageSize: number;
    private selectedPage: number;
    private nextItem: number;
    private previousItem: number;
    private nextItemValid: boolean;
    private previousItemValid: boolean;

    constructor() {
    }

    doPaging() {
        this.pageList = [];
        let i: number, count: number;
        this.selectedPage = this.currentPage;
        let remaining = this.totalItems % this.pageSize;
        let totalSize = ((this.totalItems - remaining) / this.pageSize) + (remaining === 0 ? 0 : 1);
        for ( i = (this.currentPage), count = 0; i <= totalSize && count < maxDisplayedPageCount; i++, count++ ) {
            this.pageList.push( i );
        }

        if ( i - 1 < totalSize ) {
            this.nextItemValid = true;
            this.nextItem = i;
        } else {
            this.nextItemValid = false;
        }

        if ( (this.currentPage) > firstPageNumber ) {
            this.previousItemValid = true;
            this.previousItem = this.currentPage;
        } else {
            this.previousItemValid = false;
        }
        this.setSelectedPage( this.currentPage );
    }

    setSelectedPage( pageNo: number ) {
        this.selectedPage = pageNo;
        this.pageChangeListener();
    }

    setCurrentPage( pageNo: number ) {
        this.currentPage = pageNo;
        let totalPages = (this.totalItems / this.pageSize);
        if ( totalPages < 1 ) {
            totalPages = 1;
        }
        if ( this.currentPage > totalPages ) {
            this.currentPage = totalPages
        }
        this.doPaging();
    }

    lastPage() {
        let totalPages = (this.totalItems / this.pageSize);
        this.currentPage = (totalPages) - (totalPages % maxDisplayedPageCount === 0 ? maxDisplayedPageCount : totalPages % maxDisplayedPageCount) + 1;
        this.doPaging()
    }

    nextPage( pageNo: number ) {
        this.setCurrentPage( pageNo );
    }

    previousPage( pageNo: number ) {
        let pageNumber = pageNo - maxDisplayedPageCount;
        pageNumber = pageNumber > 0 ? pageNumber : 1;
        this.setCurrentPage( pageNumber );
    }

    pageChangeListener() {
        this.pageChanged.emit( {
            currentPage: this.selectedPage
        } )
    }
}
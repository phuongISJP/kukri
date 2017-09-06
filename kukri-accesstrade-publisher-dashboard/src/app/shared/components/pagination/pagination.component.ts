import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

const firstPageNumber: number = 1;
const maxItemPagination: number = 10;
@Component( {
    selector: 'ng-pagination',
    templateUrl: 'pagination.component.html'
} )
export class PaginationComponent implements OnInit {
    @Input( 'first-text' ) firstText: string;
    @Input( 'last-text' ) lastText: string;
    @Input( 'totalItems' ) set updateTotalItems( totalItems: number ) {
        this.totalItems = totalItems;
        console.log(this.totalItems);
        this.setCurrentPage( firstPageNumber );
    };

    @Input( 'maxSize' )  set setPageSize( maxSize: number ) {
        this.pageSize = maxSize;
        this.setCurrentPage( firstPageNumber );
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
    private maxItemPage: number = maxItemPagination;

    constructor() {
    }

    ngOnInit() {
        this.currentPage = firstPageNumber;
        this.doPaging();
    }

    doPaging() {
        this.pageList = [];
        let i: number, count: number;
        this.selectedPage = this.currentPage;
        let remaining = this.totalItems % this.pageSize;
        let totalSize = ((this.totalItems - remaining) / this.pageSize) + (remaining === 0 ? 0 : 1);
        for ( i = (this.currentPage), count = 0; i <= totalSize && count < this.maxItemPage; i++, count++ ) {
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
        this.doPaging();
    }

    lastPage() {
        let totalPages = (this.totalItems / this.pageSize);
        this.currentPage = (totalPages) - (totalPages % this.maxItemPage === 0 ? this.maxItemPage : totalPages % this.maxItemPage) + 1;
        this.doPaging()
    }

    nextPage( pageNo: number ) {
        this.setCurrentPage( pageNo );
    }

    previousPage( pageNo: number ) {
        let pageNumber = pageNo - this.maxItemPage;
        pageNumber = pageNumber > 0 ? pageNumber : 1;
        this.setCurrentPage( pageNumber );
    }

    pageChangeListener() {
        this.pageChanged.emit( {
            currentPage: this.selectedPage
        } )
    }
}
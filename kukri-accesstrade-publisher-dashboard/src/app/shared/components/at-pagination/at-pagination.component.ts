/**
 * Author: Tan Nguyen
 * Version: 1.0.1
 *
 * @description Pagination component implemented from Bootstrap Pagination.
 *
 * @param {number} allItemsCount (required) - Total items count.
 * @param {number} currentPageSize (required) - Current page size (default: 10).
 * @param {number[]} pageSizeOptions (optional) - Page size options (default: [10, 20, 30, 40, 50, 100]).
 * @param {boolean} pageSizeChangeVisibility (optional) - Page size change visibility (default: true).
 * @param {number} maxSize (optional) - Max size of the pagination bar (default: 5).
 * @param {string} className (optional) - Class name of the pagination bar (default: "pagination").
 *
 * @event EventEmitter<number>() onPageChange - Event emitted when the current page changes.
 * @event EventEmitter<number>() onPageSizeChange - Event emitted when the page size changes.
 * @event EventEmitter<any> onFirstPage - Event emitted when the first page is clicked.
 * @event EventEmitter<any> onLastPage - Event emitted when the last page is clicked.
 * @event EventEmitter<any> onPreviousPage - Event emitted when the previous page is clicked.
 * @event EventEmitter<any> onNextPage - Event emitted when the next page is clicked.
 *
 * @example
 * <at-pagination
 *    [allItemsCount]="allItemsCount"
 *    [currentPageSize]="currentPageSize"
 *    [pageSizeOptions]="pageSizeOptions"
 *    [maxSize]="maxSize"
 *    (onPageChange)="onPageChange($event)"
 *    (onPageSizeChange)="onPageSizeChange($event)"
 * >
 * </at-pagination>
 */


import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import {DropdownPosition} from "@ng-select/ng-select";

@Component( {
    selector: 'at-pagination',
    templateUrl: 'at-pagination.component.html',
    styleUrls: ['at-pagination.component.scss']
} )
export class AtPaginationComponent implements OnInit, OnChanges {
    @Input() simplePagination = false;
    @Input() allItemsCount: number;
    @Input() currentPage = 1;
    @Input() currentPageSize = 10;
    @Input() pageSizeOptions: number[] = [10, 20, 30, 40, 50, 100];
    @Input() pageSizeChangeVisibility: boolean = true;
    @Input() maxSize = 5;
    @Input() className: string;
    @Input() dropdownPosition: DropdownPosition = 'auto';
    @Output() onPageChange = new EventEmitter<number>();
    @Output() onPageSizeChange = new EventEmitter<number>();
    @Output() onFirstPage = new EventEmitter<any>();
    @Output() onLastPage = new EventEmitter<any>();
    @Output() onPreviousPage = new EventEmitter<any>();
    @Output() onNextPage = new EventEmitter<any>();
    fromIndex: number;
    toIndex: number;

    constructor() {
    }

    ngOnChanges( change: SimpleChanges): void {
        if ( change.currentPage && !change.currentPage.firstChange ) {
            this.updatePaginationDetails( this.currentPageSize );
        }
    }
    pageChanged( event: number ): void {
        this.currentPage = event;
        this.updatePaginationDetails( this.currentPageSize );
        this.onPageChange.emit( event );
    }

    pageSizeChanged( event: number ): void {
        this.currentPage = 1;
        this.onPageSizeChange.emit( event );
        this.updatePaginationDetails( event );
    }

    ngOnInit(): void {
        this.updatePaginationDetails( this.currentPageSize );
    }

    updatePaginationDetails( maximumCreativePerPage: number ): void {
        this.currentPageSize = maximumCreativePerPage;
        this.fromIndex = (this.currentPage - 1) * maximumCreativePerPage + 1;
        this.toIndex = (this.fromIndex + maximumCreativePerPage) - 1;
        if ( this.toIndex > this.allItemsCount ) {
            this.toIndex = this.allItemsCount;
        }
    }

}

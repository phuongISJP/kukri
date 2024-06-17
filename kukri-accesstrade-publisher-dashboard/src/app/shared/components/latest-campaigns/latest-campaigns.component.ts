import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Campaign } from '../../models';


@Component( {
    selector: 'latest-campaigns',
    templateUrl: './latest-campaigns.component.html',
    styleUrls: ['latest-campaigns.component.scss']
} )
export class LatestCampaignsComponent implements OnInit, OnChanges {
    @Input() campaigns: Campaign[] = [];
    @Input() columns = 2;
    @Input() maxItemsPerColumn = 3;
    campaignsPages: Campaign[][][] = [];
    currentPageItems: Campaign[][] = [];
    noImagePath = 'assets/images/no-image.png';
    totalPages: number;
    currentPage = 1;

    ngOnInit(): void {
    }

    splitArrayIntoColumns = () => {
        this.campaignsPages = [];
        const maxItemsPerPage = this.columns * this.maxItemsPerColumn;
        this.campaigns.forEach( ( item, index ) => {
            const pageIndex = Math.floor( index / maxItemsPerPage );
            const columnIndex = Math.floor( (index % maxItemsPerPage) / this.maxItemsPerColumn );
            if ( !this.campaignsPages[pageIndex] ) {
                this.campaignsPages[pageIndex] = Array.from( { length: this.columns }, () => [] );
            }
            this.campaignsPages[pageIndex][columnIndex].push( item );
        } );
        this.totalPages = Math.ceil( this.campaigns.length / maxItemsPerPage );
        this.currentPageItems = this.campaignsPages[0];
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( (changes.campaigns && changes.campaigns.currentValue) || (changes.columns && changes.columns.currentValue) ) {
            this.splitArrayIntoColumns();
        }
    }

    onPageChange( $event: number ) {
        this.currentPageItems = this.campaignsPages[$event];
    }
}

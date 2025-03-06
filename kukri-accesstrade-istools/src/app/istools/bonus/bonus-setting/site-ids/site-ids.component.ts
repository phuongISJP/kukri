import { Component, OnInit } from '@angular/core';
import {
    AlertService,
    BonusService,
    BonusSettingDetails,
    SharedFunctions
} from '../../../../shared';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component( {
    selector: 'app-site-ids',
    templateUrl: './site-ids.component.html',
    styleUrls: ['site-ids.component.scss']
} )
export class SiteIdsComponent implements OnInit {
    value = '';
    keyWordSearch = new Subject<string>();
    siteIds: number[] = [];
    chunkSize = 120;
    totalItems = 0;
    fromItem = 1;
    toItem = 10;
    idsData = [];
    currentPageData = [];
    itemsPerRow = 6;
    bonusSettingId: number;
    isLoading = false;
    tableDataGroup: number[][] = [];
    isNoData = false;
    campaignName: string;

    constructor(
        protected bonusService: BonusService,
        protected router: Router,
        private route: ActivatedRoute,
        protected alertService: AlertService,
        private fn: SharedFunctions,
    ) {
    }

    ngOnInit(): void {
        this.route.queryParams.subscribe( params => {
            this.bonusSettingId = params.bonusSettingId;
            if ( params.bonusSettingId ) {
                this.getBonusSettingDataDetails( this.bonusSettingId );
            }
        } );
        this.search();
    }

    getBonusSettingDataDetails( bonusSettingId: number ) {
        this.isLoading = true;
        this.bonusService.getBonusSettingDetails( bonusSettingId ).subscribe( {
            next: ( response: BonusSettingDetails ) => {
                this.isLoading = false;
                response.bonusSettingId = bonusSettingId;
                this.campaignName = response.campaignName;
                this.siteIds = response.siteIds;
                this.totalItems = this.siteIds.length;
                this.idsData = this.fn.splitArrayIntoChunks( this.siteIds, this.chunkSize );
                if ( this.idsData.length > 0 ) {
                    this.currentPageData = this.idsData[0];
                    this.groupItems();
                    this.fromItem = 1;
                    this.toItem = this.chunkSize;
                }
            },
            error: ( error: any ) => {
                this.isLoading = false;
                this.alertService.showError( error.error.errorMessage );
            }
        } );
    }

    pageChanged( $event: any ) {
        this.currentPageData = this.idsData[$event.currentPage - 1];
        this.groupItems();
        this.fromItem = this.chunkSize * ($event.currentPage - 1) + 1;
        this.toItem = this.chunkSize * $event.currentPage;
        if ( this.toItem > this.totalItems ) {
            this.toItem = this.totalItems;
        }
    }

    groupItems() {
        if ( this.currentPageData.length === 0 ) {
            this.tableDataGroup = [];
            return;
        }
        this.tableDataGroup = [];
        for ( let i = 0; i < this.currentPageData.length; i += this.itemsPerRow ) {
            this.tableDataGroup.push( this.currentPageData.slice( i, i + this.itemsPerRow ) );
        }
    }

    setKeyword( $event: any ) {
        this.keyWordSearch.next( $event );
    }

    private search() {
        this.isNoData = false;
        this.keyWordSearch.pipe( debounceTime( 500 ) ).subscribe( value => {
            const result = this.siteIds.filter( id => id.toString().includes( value ) );
            this.isNoData = result.length === 0;
            if ( this.isNoData ) {
                this.currentPageData = [];
                this.tableDataGroup = [];
                return;
            }
            this.totalItems = result.length;
            this.fromItem = 1;
            this.toItem = this.chunkSize;
            this.idsData = this.fn.splitArrayIntoChunks( result, this.chunkSize );
            this.currentPageData = this.idsData[0] || [];
            this.groupItems();
        } );
    }

    clearKeyword() {
        this.value = '';
        this.keyWordSearch.next( this.value );
    }
}

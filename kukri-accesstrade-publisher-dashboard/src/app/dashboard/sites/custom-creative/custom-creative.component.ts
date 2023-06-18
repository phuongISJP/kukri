import { HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import * as moment from 'moment';
import {
    CreativeService,
    CustomCreative, CustomCreativeData, CustomCreativeLinksSearchCondition, defaultPeriodForMonthlyReport,
    DownloadCreative,
    LocalizationService,
    LocalStorageService, MomentService,
    SiteService
} from 'src/app/shared';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';
import { CREATIVE_IDS_KEY, EMPTY_CELL } from '../../../shared/constants/custom-creative/custom-creative';

@Component( {
    selector: 'app-custom-creative',
    templateUrl: './custom-creative.component.html',
    styleUrls: ['./custom-creative.component.scss']
} )
export class CustomCreativeComponent implements OnInit {
    isMultipleCustomCreative: boolean;
    newCustomCreative: CustomCreative = new CustomCreative();
    siteId: number;
    progress: number;
    isGenerateFailed = false;
    isUploading = false;
    fileName = '';
    customCreatives: CustomCreative[] = [];
    currentPageCustomCreatives: CustomCreative[] = [];
    totalItems: number;
    isVisibleGenerator: boolean;
    lastedCreativeIds: any[] = [];
    campaignId: number;
    isLoading = false;

    constructor(
        private siteService: SiteService,
        private creativeService: CreativeService,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
    ) {
    }

    ngOnInit() {
        this.isMultipleCustomCreative = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.getIdFromStorage();
        this.creativeService.currentPageCustomCreatives$.subscribe( ( customCreatives ) => {
            this.currentPageCustomCreatives = customCreatives.content;
            this.totalItems = customCreatives.totalItems;
        } );
    }

    generate( data: CustomCreative ) {
        this.fileName = this.newCustomCreative.campaignName + '-' + moment().format( 'MM-DD-YYYY' );
        this.creativeService.generateCustomCreatives( this.siteId, data.campaignId, data ).subscribe(
            ( event: HttpEvent<any> ) => {
                switch ( event.type ) {
                    case HttpEventType.Sent:
                        this.isVisibleGenerator = true;
                        break;
                    case HttpEventType.UploadProgress:
                        this.progress = Math.round( (event.loaded / event.total) * 100 );
                        this.isUploading = !!(this.progress > 0 && this.progress < 100);
                        break;
                    case HttpEventType.Response:
                        this.customCreatives = event.body;
                        if ( this.customCreatives.length > 0 ) {
                            this.lastedCreativeIds = this.lastedCreativeIds.filter( ( creativeId ) => {
                                return creativeId.campaignId !== data.campaignId;
                            } );
                            this.customCreatives.forEach( ( creative ) => {
                                this.lastedCreativeIds.push( {
                                    creativeId: creative.id,
                                    campaignId: data.campaignId,
                                } );
                            } );
                            this.currentPageCustomCreatives.forEach( item => {
                                item.isNew = false;
                            } );
                        }
                        this.localStorageService.setItem( CREATIVE_IDS_KEY, JSON.stringify( this.lastedCreativeIds ) );
                        const customCreativeData = new CustomCreativeData( this.currentPageCustomCreatives, this.totalItems );
                        this.prepareData( customCreativeData );
                        break;
                }
            },
            ( error: HttpErrorResponse ) => {
                this.isGenerateFailed = true;
            }
        );
    }

    getIdFromStorage() {
        const ids = this.localStorageService.getStringItem( CREATIVE_IDS_KEY );
        ids ? this.lastedCreativeIds = JSON.parse( ids ) : this.lastedCreativeIds = [];
    }

    confirmDialog() {
        this.isVisibleGenerator = false;
    }

    download() {
        this.isVisibleGenerator = false;

        if ( this.customCreatives.length === 0 ) {
            return;
        }

        const csv = this.customCreatives.map( ( creative ) => {
            const subIds = creative.subIds.map( ( subId ) => {
                return subId.name + '=' + subId.value;
            } ).join( ',' );

            return new DownloadCreative(
                creative.siteId,
                creative.campaignName || EMPTY_CELL,
                creative.name || EMPTY_CELL,
                creative.affiliateLink || EMPTY_CELL,
                creative.landingUrl || EMPTY_CELL,
                creative.imageUrl || EMPTY_CELL,
                creative.imageLink || EMPTY_CELL,
                creative.anchorText || EMPTY_CELL,
                creative.trackingTemplate || EMPTY_CELL,
                creative.finalUrl || EMPTY_CELL,
                subIds
            );
        } );

        const headers = Object.keys( csv[0] ).join( ',' );
        const localizeHeader = headers.split( ',' ).map( ( item ) => {
            return this.localizationService.localize( item );
        } );

        const options = {
            fieldSeparator: ',',
            quoteStrings: '"',
            decimalseparator: '.',
            showLabels: true,
            showTitle: false,
            useBom: true,
            noDownload: false,
            headers: localizeHeader
        };

        new Angular5Csv( csv, this.fileName, options );
    }

    doneRefresh( $event: any ) {
        if ( $event.isRefresh ) {
            this.prepareData( $event.data );
        }
        this.isLoading = false;
    }

    prepareData( data: CustomCreativeData ) {
        const refreshCreative: CustomCreative[] = data.content;
        console.log( 'prepareData', data );
        const totalCreativeCount = data.totalItems;
        console.log( 'totalCreativeCount', totalCreativeCount )
        const pageSize = refreshCreative.length > this.customCreatives.length
            ? refreshCreative.length : this.customCreatives.length;
        if ( this.customCreatives.length > 0 && this.customCreatives.length < refreshCreative.length ) {
            this.customCreatives.forEach( ( creative, index ) => {
                refreshCreative[index] = creative;
            } );
            this.currentPageCustomCreatives = refreshCreative;
        } else if ( this.customCreatives.length > 0 && this.customCreatives.length > refreshCreative.length ) {
            this.currentPageCustomCreatives = this.customCreatives.slice( 0, pageSize );
        } else {
            this.currentPageCustomCreatives = refreshCreative;
        }
        this.totalItems += this.customCreatives.length;
        this.creativeService.currentPageCustomCreatives.next( {
            content: this.currentPageCustomCreatives,
            totalItems: totalCreativeCount + this.customCreatives.length
        } );
    }

    onCampaignIdChange( $event: number ) {
        this.campaignId = $event;
        if ( this.campaignId ) {
            this.isLoading = true;
        }
    }
}

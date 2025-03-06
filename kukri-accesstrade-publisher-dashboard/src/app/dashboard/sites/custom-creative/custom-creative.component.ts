import { HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import * as moment from 'moment';
import {
    AlertsService,
    CountryService,
    CreativeService,
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksSearchCondition,
    defaultPeriodForMonthlyReport,
    DownloadCreativeRow,
    LocalizationService,
    LocalStorageService,
    MomentService, PagesService,
    SiteService
} from 'src/app/shared';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';
import { CREATIVE_IDS_KEY, EMPTY_CELL } from '../../../shared/constants/custom-creative/custom-creative';
import { Subscription } from 'rxjs/Subscription';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
    selector: 'app-custom-creative',
    templateUrl: './custom-creative.component.html',
    styleUrls: ['./custom-creative.component.scss']
} )
export class CustomCreativeComponent implements OnInit, OnDestroy {
    isMultipleCustomCreative: boolean;
    newCustomCreative: CustomCreative = new CustomCreative();
    siteId: number;
    progress: number;
    isGenerateFailed = false;
    isDisplayMessage = false;
    isUploading = false;
    errorLazadaLinkGen = false;
    fileName = '';
    customCreatives: CustomCreative[] = [];
    currentPageCustomCreatives: CustomCreative[] = [];
    totalItems: number;
    isVisibleGenerator: boolean;
    lastedCreativeIds: any[] = [];
    campaignId: number;
    isLoading = false;
    isMobileView: boolean;
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();
    customCreativeSubscription: Subscription;
    fromDate: string;
    toDate: string;
    zoneId: string;
    isPending: boolean;
    constructor(
        private siteService: SiteService,
        private creativeService: CreativeService,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService,
        private momentService: MomentService,
        private countryService: CountryService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private pagesService: PagesService,
        private alertService: AlertsService
    ) {
        this.pagesService.pageTitle.next( 'Custom Creative Generator' );
    }

    ngOnInit() {
        this.initConditions();
        this.isMultipleCustomCreative = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.getIdFromStorage();
        this.creativeService.currentPageCustomCreatives$.subscribe( ( customCreatives ) => {
            this.currentPageCustomCreatives = customCreatives.content;
            this.totalItems = customCreatives.totalItems;
        } );
    }

    ngOnDestroy() {
        if ( this.customCreativeSubscription ) {
            this.customCreativeSubscription.unsubscribe();
        }
    }

    refreshCustomCreatives( campaignId: number, pageLimit?: number ) {
        this.isLoading = true;
        this.isMobileView ? this.conditions.limit = 10 : this.conditions.limit = 15;
        if ( pageLimit ) {
            this.conditions.limit = pageLimit;
        }
        this.customCreativeSubscription = this.creativeService.listCustomCreatives( this.siteId, campaignId, this.conditions )
            .subscribe( ( response: CustomCreativeData ) => {
                    this.isLoading = false;
                    if (response.content.length > 0) {  response.content.forEach( ( creative: CustomCreative ) => {
                        creative.isNew = this.lastedCreativeIds.indexOf( creative.id ) > -1;
                    } );
                    }
                    this.creativeService.currentPageCustomCreatives.next( response );
                },
                error => {
                    this.isLoading = false;
                } );
    }

    generate( data: CustomCreative ) {
        this.isPending = true;
        this.fileName = this.newCustomCreative.campaignName + '-' + moment().format( 'MM-DD-YYYY' );
        this.errorLazadaLinkGen = false;
        this.isDisplayMessage = false;
        this.isGenerateFailed = false;
        this.creativeService.generateCustomCreatives( this.siteId, data.campaignId, data ).subscribe(
            ( event: HttpEvent<any> ) => {
                switch ( event.type ) {
                    case HttpEventType.Sent:
                        if (data.landingUrls.length > 1) { this.isVisibleGenerator = true; }
                        break;
                    case HttpEventType.UploadProgress:
                        this.progress = Math.round( (event.loaded / event.total) * 100 );
                        this.isUploading = !!(this.progress > 0 && this.progress < 100);
                        break;
                    case HttpEventType.Response:
                        this.customCreatives = event.body;
                        if ( this.customCreatives.length > 0 ) {
                            if (!this.customCreatives[this.customCreatives.length - 1].status) {
                                this.isGenerateFailed = true;
                            }
                            if ( this.customCreatives.length === 1 ) {
                                this.router.navigate( [], {
                                    queryParams: { createdId: this.customCreatives[0].id },
                                    relativeTo: this.activatedRoute
                                } );
                            }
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
                        this.refreshCustomCreatives( this.campaignId );
                        this.isPending = false;
                        this.isDisplayMessage = true;
                        this.alertService.showSuccess( this.localizationService.localize( 'Affiliate link is generated successfully!') );
                        break;
                }
            },
            ( error: HttpErrorResponse ) => {
                this.isPending = false;
                this.errorLazadaLinkGen = error.error.errorMessage === 'lazadaLinkGenerateError';
                this.isDisplayMessage = true;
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
            let subIds = '';
            if (creative.subIds) {
                subIds = creative.subIds.map( ( subId ) => {
                    return subId.name + '=' + subId.value;
                } ).join( ',' );
            }

            return new DownloadCreativeRow(
                creative.status === true ? 'Success' : 'Fail',
                creative.reason || EMPTY_CELL,
                creative.siteId,
                creative.campaignName || EMPTY_CELL,
                creative.id,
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

    onCampaignIdChange( $event: number ) {
        if ( this.customCreativeSubscription ) {
            this.customCreativeSubscription.unsubscribe();
            this.isLoading = false;
        }
        this.campaignId = $event;
        if ( this.campaignId ) {
            this.refreshCustomCreatives( this.campaignId );
        }
    }

    initConditions() {
        this.countryService.getZoneId().subscribe(
            ( res: string ) => {
                this.zoneId = res;
            }
        );
        const page = 1;
        const limit = 15;
        this.fromDate = this.momentService.getDateDaysBefore( defaultPeriodForMonthlyReport );
        this.toDate = this.momentService.getDateToday();
        const fromDate = this.momentService.createDateParameter(this.fromDate, this.zoneId);
        const toDate = this.momentService.createDateParameter(this.momentService.addDays( this.toDate, 1 ), this.zoneId );
        this.conditions = new CustomCreativeLinksSearchCondition( page, limit, fromDate, toDate );
    }
}

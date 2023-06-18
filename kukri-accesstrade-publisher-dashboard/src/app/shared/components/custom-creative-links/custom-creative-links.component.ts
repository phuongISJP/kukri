import { Component, EventEmitter, Input, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CustomCreative, CustomCreativeData, CustomCreativeLinksSearchCondition, } from '../../models';
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService
} from '../../services';
import { DatePipe } from '@angular/common';
import { DateBasedReportComponent } from '../../../dashboard/sites/reports/date-based-report.component';
import { CREATIVE_IDS_KEY } from '../../constants/custom-creative/custom-creative';
import { Subscription } from "rxjs/Subscription";
import { defaultPeriodForMonthlyReport } from "../../constants";
import * as moment from "moment";

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.scss']
} )

export class CustomCreativeLinksComponent extends DateBasedReportComponent implements OnInit, OnDestroy {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean = false;

    isSearchingConditionExpanded: boolean;
    pickerRangeSwitch = false;
    isExpanded = new EventEmitter<boolean>();
    createdCustomCreative: CustomCreative = new CustomCreative();
    isDisplayCreatedCreative: boolean = false;
    isMobileView: boolean;
    creativeBoxWidth: number;

    allowedCreativeGroupPerPage: number;
    isDisplayPagination: boolean = false;
    creativeStartIndex: number = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex: number = 1;
    maximumCreativePerPage: number;
    localizedPaginationMessage = '';
    itemPerGroup: number;
    isShowingSearch = false;
    customCreativeSubscription: Subscription;
    lastedCreativeIds: any[] = [];
    currentPageCustomCreatives: CustomCreative[];
    totalItems: number;
    customCreatives: CustomCreative[];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();

    constructor(
        protected creativeService: CreativeService,
        protected googleChartsService: GoogleChartsService,
        protected localizationService: LocalizationService,
        protected siteService: SiteService,
        private translate: TranslateService,
        private datePipe: DatePipe,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        reportService: ReportService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
        public localStorageService: LocalStorageService
    ) {
        super( creativeService, siteService, campaignService, dateRangePickerService,
            momentService, googleChartsService, reportService, localizationService,
            fileService, countryService, publisherAccountService );
    }

    ngOnInit() {
        this.initConditions();
        this.getIdFromStorage();
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.isMobileView ? this.conditions.limit = 10 : this.conditions.limit = 15;
        this.refreshCustomCreatives( this.campaignId, this.conditions.limit );
        this.creativeService.currentPageCustomCreatives$.subscribe( ( response: CustomCreativeData ) => {
            this.currentPageCustomCreatives = response.content;
            this.totalItems = response.totalItems;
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
                    this.creativeService.currentPageCustomCreatives.next( response );
                },
                error => {
                    this.isLoading = false;
                } );
    }

    getIdFromStorage() {
        const ids = this.localStorageService.getStringItem( CREATIVE_IDS_KEY );
        ids ? this.lastedCreativeIds = JSON.parse( ids ) : this.lastedCreativeIds = [];
    }

    generate( data: CustomCreative ) {
        this.isLoading = true;
        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, data )
            .subscribe( ( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                this.createdCustomCreative = response.data;
                if ( response.isStatusOk ) {
                    this.createdCustomCreative.isNew = true;
                    this.lastedCreativeIds = this.lastedCreativeIds.filter( ( creativeId ) => {
                        return creativeId.campaignId !== data.campaignId;
                    } );
                    this.lastedCreativeIds.push( {
                        creativeId: this.createdCustomCreative.id,
                        campaignId: data.campaignId,
                    } );
                    this.createdCustomCreative.createdOn = this.momentService.getMoment();
                    this.customCreatives.push( this.createdCustomCreative );
                    this.customCreatives = this.customCreatives.sort( ( a, b ) => {
                        return b.id - a.id;
                    } );
                    this.localStorageService.setItem( CREATIVE_IDS_KEY, JSON.stringify( this.lastedCreativeIds ) );
                    this.customCreatives.forEach( ( creative: CustomCreative ) => {
                        creative.isNew = creative.id === this.createdCustomCreative.id;
                    } );
                    this.totalCreativeCount = this.customCreatives.length;
                    this.isShowingSearch = true;
                    this.newCustomCreative = new CustomCreative();
                }
            } );
    }
    initConditions() {
        const page = 1;
        const limit = 15;
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForMonthlyReport );
        fromDate = moment( fromDate + ' 00:00:00' ).format( 'YYYY-MM-DDTHH:mm:ss[Z]' );
        let toDate: string = this.momentService.getDateToday();
        toDate = moment( toDate + ' 23:59:59' ).format( 'YYYY-MM-DDTHH:mm:ss[Z]' );
        this.conditions = new CustomCreativeLinksSearchCondition( page, limit, fromDate, toDate );
    }
}

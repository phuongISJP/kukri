import { Component, Input, OnDestroy, OnInit } from '@angular/core';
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

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.scss']
} )

export class CustomCreativeLinksComponent implements OnInit, OnDestroy {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean = false;

    isSearchingConditionExpanded: boolean;
    createdCustomCreative: CustomCreative = new CustomCreative();
    isDisplayCreatedCreative: boolean = false;
    isMobileView: boolean;
    creativeBoxWidth: number;

    isShowingSearch = false;
    customCreativeSubscription: Subscription;
    lastedCreativeIds: any[] = [];
    totalItems: number;
    customCreatives: CustomCreative[];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();
    fromDate: string;
    toDate: string;
    zoneId: string;

    constructor(
        protected creativeService: CreativeService,
        protected googleChartsService: GoogleChartsService,
        protected siteService: SiteService,
        protected translate: TranslateService,
        protected momentService: MomentService,
        protected countryService: CountryService,
        public localStorageService: LocalStorageService
    ) {
    }

    ngOnInit() {
        this.initConditions();
        this.getIdFromStorage();
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.isMobileView ? this.conditions.limit = 10 : this.conditions.limit = 15;
        this.refreshCustomCreatives( this.campaignId );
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
                    response.content.forEach( ( creative: CustomCreative ) => {
                        creative.isNew = creative.id === this.createdCustomCreative.id;
                    } );
                    this.creativeService.currentPageCustomCreatives.next( response );
                    this.isLoading = false;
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
                    this.lastedCreativeIds = this.lastedCreativeIds.filter( ( creativeId ) => {
                        return creativeId.campaignId !== data.campaignId;
                    } );
                    this.lastedCreativeIds.push( {
                        creativeId: this.createdCustomCreative.id,
                        campaignId: data.campaignId,
                    } );
                    this.createdCustomCreative.createdOn = this.momentService.getMoment();
                    this.localStorageService.setItem( CREATIVE_IDS_KEY, JSON.stringify( this.lastedCreativeIds ) );
                    this.refreshCustomCreatives( this.campaignId );
                    this.isShowingSearch = true;
                    this.isDisplayCreatedCreative = true;
                }
            } );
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
        const toDate = this.momentService.createDateParameter( this.toDate, this.zoneId );
        this.conditions = new CustomCreativeLinksSearchCondition( page, limit, fromDate, toDate );
    }
}

import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CustomCreative, CustomCreativeData, CustomCreativeLinksSearchCondition, } from '../../models';
import {
    AlertsService,
    CountryService,
    CreativeService,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    SiteService
} from '../../services';
import { CREATIVE_IDS_KEY } from '../../constants/custom-creative/custom-creative';
import { Subscription } from 'rxjs/Subscription';
import { defaultPeriodForMonthlyReport } from '../../constants';
import { ActivatedRoute, Router } from '@angular/router';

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
    errorLazadaLinkGen = false;

    isShowingSearch = false;
    customCreativeSubscription: Subscription;
    lastedCreativeIds: any[] = [];
    totalItems: number;
    customCreatives: CustomCreative[];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();
    fromDate: string;
    toDate: string;
    zoneId: string;
    tabIndex: number = 0;
    constructor(
        protected creativeService: CreativeService,
        protected googleChartsService: GoogleChartsService,
        protected siteService: SiteService,
        protected momentService: MomentService,
        protected countryService: CountryService,
        public localStorageService: LocalStorageService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private alertService: AlertsService,
        private localizationService: LocalizationService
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
        this.activatedRoute.queryParams.subscribe(params => {
            this.tabIndex = params['tabIndex'];
        });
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
        this.errorLazadaLinkGen = false;
        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, data )
            .subscribe( ( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                this.createdCustomCreative = response.data;
                if ( response.isStatusOk ) {
                    this.lastedCreativeIds = this.lastedCreativeIds.filter( ( creativeId ) => {
                        return creativeId.campaignId !== this.campaignId;
                    } );
                    this.lastedCreativeIds.push( {
                        creativeId: this.createdCustomCreative.id,
                        campaignId: this.campaignId,
                    } );
                    this.router.navigate([], {
                        queryParams: {
                            createdId: this.createdCustomCreative.id,
                            tabIndex: this.tabIndex
                        },
                        relativeTo: this.activatedRoute
                    });
                    this.localStorageService.setItem( CREATIVE_IDS_KEY, JSON.stringify( this.lastedCreativeIds ) );
                    this.refreshCustomCreatives( this.campaignId );
                    this.isShowingSearch = true;
                    this.isDisplayCreatedCreative = true;
                    const localizedSuccessMessage = this.localizationService.localize( 'Creative link is generated successfully!' );
                    this.alertService.showSuccess(  localizedSuccessMessage );
                }
            },
            error => {
                this.router.navigate([], {
                    queryParams: {
                        tabIndex: this.tabIndex
                    },
                    relativeTo: this.activatedRoute
                });
                this.isLoading = false;
                this.errorLazadaLinkGen = error.error.errorMessage === 'lazadaLinkGenerateError';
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
        const toDate = this.momentService.createDateParameter( this.momentService.addDays( this.toDate, 1 ), this.zoneId );
        this.conditions = new CustomCreativeLinksSearchCondition( page, limit, fromDate, toDate );
    }
}

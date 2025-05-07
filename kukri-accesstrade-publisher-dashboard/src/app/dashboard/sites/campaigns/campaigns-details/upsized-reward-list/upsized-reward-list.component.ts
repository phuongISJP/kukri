import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit
} from '@angular/core';
import {
    Campaign,
    CampaignService,
    datePipeDateFormat,
    DateRange,
    DateRangePickerService,
    DeviceService,
    FindCampaignDetailsRequest,
    PublisherAccountService,
    rewardType,
    SiteService,
    StringService,
    upsizedRangeLabels,
    UpsizedReward
} from '../../../../../shared';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, Subscription } from 'rxjs';
import {
    HourlyRewardItem
} from "../../../../../shared/models/campaigns/hourly-reward.model";

@Component( {
    selector: 'app-upsized-reward-list',
    templateUrl: './upsized-reward-list.component.html',
    styleUrls: ['./upsized-reward-list.component.scss']
} )
export class UpsizedRewardListComponent implements OnInit, AfterViewInit, OnDestroy {

    constructor(
        private siteService: SiteService,
        private campaignService: CampaignService,
        private publisherAccountService: PublisherAccountService,
        public activatedRoute: ActivatedRoute,
        private router: Router,
        private deviceService: DeviceService,
        private stringService: StringService,
        private dataRangePickerService: DateRangePickerService,
        private cdr: ChangeDetectorRef
    ) {
    }
    isLoading = false;
    upsizedRangeLabels = upsizedRangeLabels;
    campaignId: number;
    campaignDetails: Campaign;
    hourlyRewards: HourlyRewardItem[] = [];
    paginatedHourlyRewards: HourlyRewardItem[] = [];
    siteId: number;
    upsizedRewards: UpsizedReward[] = [];
    currencyCode: string;
    conditions: FindCampaignDetailsRequest;
    isMobile: boolean;
    isMobileSubscription: Subscription;
    initPeriod: string;
    periodParams: string;

    // Pagination properties
    currentPage = 1;
    pageSize = 10;
    pageSizeOptions: number[] = [5, 10, 20, 50];
    allItemsCount = 0;

    protected readonly datePipeDateFormat = datePipeDateFormat;

    ngOnInit(): void {
        this.initConditions();
        this.loadAllData();
    }

    ngAfterViewInit() {
        this.deviceService.isMobile$.subscribe( isMobile => {
            this.isMobile = isMobile;
        } );
    }

    ngOnDestroy() {
        if ( this.isMobileSubscription ) {
            this.isMobileSubscription.unsubscribe();
        }
    }

    initConditions() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.campaignId = this.activatedRoute.snapshot.params.id;
        this.periodParams = this.activatedRoute.snapshot.queryParams.period;
        const dateRange = this.getDateRangeFromPeriod( this.periodParams );
        this.conditions = new FindCampaignDetailsRequest( this.campaignId, this.siteId, dateRange.fromDate, dateRange.toDate );
    }

    loadAllData() {
        this.isLoading = true;
        forkJoin( [this.publisherAccountService.getCurrency(),
            this.campaignService.getCampaignDetails( this.conditions ),
            this.campaignService.getHourlyReward( this.conditions )
        ] ).subscribe( {
            next: ( [currencyCode, campaignDetails, hourlyRewardResponse] ) => {
                this.currencyCode = currencyCode;
                this.campaignDetails = campaignDetails;
                const allHourlyRewards = hourlyRewardResponse.hourlyRewards;
                this.hourlyRewards = this.campaignService.detectHourlyRewards(allHourlyRewards);
                this.allItemsCount = this.hourlyRewards.length;
                this.applyPagination();
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        } );
    }

    searchCampaignDetailsWithConditions() {
        this.isLoading = true;
        const navigationUrl = `/dashboard/sites/campaigns/${this.conditions.campaignId}/all-upsized-rewards`;
        this.router.navigate( [navigationUrl], {
            queryParams: {
                period: this.stringService.trimAndLower( this.initPeriod ),
            },
            relativeTo: this.activatedRoute
        } );

        forkJoin( [
            this.campaignService.getCampaignDetails( this.conditions ),
            this.campaignService.getHourlyReward( this.conditions )
        ] ).subscribe( {
            next: ( [campaignDetails, hourlyRewardResponse] ) => {
                this.campaignDetails = campaignDetails;
                const allHourlyRewards = hourlyRewardResponse.hourlyRewards;
                this.hourlyRewards = this.campaignService.detectHourlyRewards(allHourlyRewards);
                this.allItemsCount = this.hourlyRewards.length;
                this.currentPage = 1;
                this.applyPagination();
                this.isLoading = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        } );
    }

    getUnit( type: string ) {
        return type === rewardType.cpaSales ? '%' : ` ${this.currencyCode}`;
    }

    showReward( $event: any ) {
        this.conditions.campaignId = $event.campaignId;
        this.campaignId = $event.campaignId;
        this.initPeriod = $event.periodLabel;
        const range: DateRange = this.getDateRangeFromPeriod( this.initPeriod );
        if ( range ) {
            this.conditions.fromDate = range.fromDate;
            this.conditions.toDate = range.toDate;
        }
        this.searchCampaignDetailsWithConditions();
    }

    onPeriodChanged( $event: string ) {
        this.initPeriod = $event;
        const range: DateRange = this.getDateRangeFromPeriod( this.initPeriod );
        if ( range ) {
            this.conditions.fromDate = range.fromDate;
            this.conditions.toDate = range.toDate;
        }
        this.searchCampaignDetailsWithConditions();
    }

    private findPeriodLabel( parameter: string ) {
        return this.upsizedRangeLabels.find( label => this.stringService.trimAndLower( label ) === this.stringService.trimAndLower( parameter ) ) || this.upsizedRangeLabels[0];
    }

    getDateRangeFromPeriod( periodParams: string ): DateRange {
        const ranges = this.dataRangePickerService.generateDateRanges( this.upsizedRangeLabels );
        this.initPeriod = this.findPeriodLabel( periodParams );
        return new DateRange( ranges[this.initPeriod][0], ranges[this.initPeriod][1], this.initPeriod );
    }

    applyPagination() {
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = Math.min(startIndex + this.pageSize, this.hourlyRewards.length);
        this.paginatedHourlyRewards = this.hourlyRewards.slice(startIndex, endIndex);
    }

    pageChanged(page: number) {
        this.currentPage = page;
        this.applyPagination();
    }

    pageSizeChanged(pageSize: number) {
        this.pageSize = pageSize;
        this.currentPage = 1;
        this.applyPagination();
    }
}

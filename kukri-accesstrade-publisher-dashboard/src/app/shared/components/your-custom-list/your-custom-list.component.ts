import { Component, EventEmitter, Input, OnDestroy, Output } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksSearchCondition,
    DownloadCreative,
} from '../../models';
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
import { CREATIVE_IDS_KEY, EMPTY_CELL } from '../../constants/custom-creative/custom-creative';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';
import { Subscription } from 'rxjs/Subscription';
import { defaultPeriodForMonthlyReport, localStorageName } from '../../constants';
import subIds = localStorageName.subIds;

@Component( {
    selector: 'app-your-custom-list',
    templateUrl: './your-custom-list.component.html',
    styleUrls: ['./your-custom-list.component.scss']
} )

export class YourCustomListComponent extends DateBasedReportComponent implements OnDestroy {

    constructor(
        protected creativeService: CreativeService,
        protected googleChartsService: GoogleChartsService,
        protected localizationService: LocalizationService,
        protected siteService: SiteService,
        private translate: TranslateService,
        private datePipe: DatePipe,
        protected campaignService: CampaignService,
        protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected reportService: ReportService,
        protected fileService: FileService,
        protected countryService: CountryService,
        protected publisherAccountService: PublisherAccountService,
        protected localStorageService: LocalStorageService,
    ) {
        super( creativeService, siteService, campaignService, dateRangePickerService,
            momentService, googleChartsService, reportService, localizationService,
            fileService, countryService, publisherAccountService );
    }

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();
    @Output() pageChange: EventEmitter<number> = new EventEmitter<number>();
    @Output() changePageSize: EventEmitter<number> = new EventEmitter<number>();

    siteId: number;
    isCustomCreativeAvailable = false;

    isSearchingConditionExpanded: boolean;
    pickerRangeSwitch = false;
    refreshPickerRangeCharacter = ' ';
    pages = [15, 30, 60];
    mobilePages = [10, 20, 40];
    customCreatives: CustomCreative[] = [];
    customCreativesFilter: CustomCreative[] = [];
    groupedCustomCreatives: CustomCreative[][] = [];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();

    createdCustomCreative: CustomCreative = new CustomCreative();
    isDisplayCreatedCreative = false;
    isMobileView: boolean;

    allowedCreativeGroupPerPage: number;
    creativeStartIndex = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex = 1;
    maximumCreativePerPage: number;
    paginationMessage = 'PaginationMessage {}';
    localizedPaginationMessage = '';
    itemPerGroup: number;
    isNoData = true;
    isShowingSearch = false;
    creativeBoxWidth: any;
    lastedCreativeIds: any[] = [];
    isExpanded = new EventEmitter<boolean>();
    customCreativeSubscription: Subscription;

    protected readonly localStorageName = localStorageName;
    protected readonly subIds = subIds;
    ngOnInit(): void {
        this.getIdFromStorage();
        this.initConditions();
        this.setRangePicker(this.conditions.fromDate, this.conditions.toDate);
        this.updateOnLanguageChange();
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.customCreativeSubscription = this.creativeService.currentPageCustomCreatives$
            .subscribe( ( data: CustomCreativeData ) => {
                console.log('data refresh', data);
                this.customCreatives = data.content;
                this.getIdFromStorage();
                if ( this.lastedCreativeIds.length > 0 ) {
                    const creativeIds = this.lastedCreativeIds.map( ( item ) => {
                        return item.creativeId;
                    } );
                    this.customCreatives.forEach( ( creative: CustomCreative ) => {
                        if ( creativeIds.indexOf( creative.id ) > -1 ) {
                            creative.isNew = true;
                        }
                    } );
                }
                this.totalCreativeCount = data.totalItems;
                this.isNoData = this.totalCreativeCount === 0;
                console.log('isNoData', this.isNoData);
                this.isShowingSearch = !this.isNoData;
                this.setGroupedCustomCreatives( this.customCreatives, this.maximumCreativePerPage );
            } );
    }

    ngOnDestroy(): void {
        if ( this.customCreativeSubscription ) {
            this.customCreativeSubscription.unsubscribe();
        }
    }

    getIdFromStorage() {
        const ids = this.localStorageService.getStringItem( CREATIVE_IDS_KEY );
        ids ? this.lastedCreativeIds = JSON.parse( ids ) : this.lastedCreativeIds = [];
    }

    refreshCustomCreatives(campaignId: number, pageLimit?: number) {
        this.isLoading = true;
        this.isMobileView ? this.conditions.limit = 10 : this.conditions.limit = 15;
        if ( pageLimit ) { this.conditions.limit = pageLimit ; }
        this.customCreativeSubscription = this.creativeService.listCustomCreatives( this.siteId, campaignId, this.conditions )
            .subscribe( ( response: CustomCreativeData ) => {
                    this.creativeService.currentPageCustomCreatives.next( response );
                    this.isLoading = false;
                },
                error => {
                    this.isLoading = false;
                } );
    }

    setGroupedCustomCreatives( customCreatives: CustomCreative[],
                               maximumCreativePerPage: number) {
        console.log('setGroupedCustomCreatives', customCreatives, maximumCreativePerPage);
        if ( this.isMobileView ) {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 2 );
            this.updatePaginationDetails( maximumCreativePerPage );
        } else {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 3 );
            this.updatePaginationDetails( maximumCreativePerPage );
            console.log('groupedCustomCreatives', this.groupedCustomCreatives);
        }
    }

    updatePaginationDetails( maximumCreativePerPage: number ): void {
        this.maximumCreativePerPage = maximumCreativePerPage;
        this.creativeEndIndex = (this.creativeStartIndex + maximumCreativePerPage) - 1;
        this.allowedCreativeGroupPerPage = this.maximumCreativePerPage / this.itemPerGroup;
        this.localizePaginationMessage();
    }

    generate( data: CustomCreative ) {
        this.isLoading = true;
        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, data )
            .subscribe( ( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                this.createdCustomCreative = response.data;
                if ( response.isStatusOk ) {
                    this.createdCustomCreative.createdOn = this.momentService.getMoment();
                    this.customCreatives.push( this.createdCustomCreative );
                    this.customCreativesFilter = [];
                    this.totalCreativeCount = this.customCreatives.length;
                    this.isNoData = this.totalCreativeCount === 0;
                    this.isShowingSearch = true;
                    this.newCustomCreative = new CustomCreative();
                    this.setGroupedCustomCreatives(this.customCreatives, this.maximumCreativePerPage);
                    this.initConditions();
                    this.setRangePicker(this.conditions.fromDate, this.conditions.toDate);
                }
                this.localizePaginationMessage();
                this.isDisplayCreatedCreative = true;
                this.isLoading = false;
            } );
    }

    openOnlySelectedCreative( i: number ) {
        const targetCreativeStatus = this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks;
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
        this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks = !targetCreativeStatus;
        if ( this.customCreatives.find( customCreative => customCreative.id === i ).isNew ) {
            this.customCreatives.find( customCreative => customCreative.id === i ).isNew = false;
            this.lastedCreativeIds.splice( this.lastedCreativeIds.indexOf( i ), 1 );
            this.localStorageService.setItem( CREATIVE_IDS_KEY, JSON.stringify( this.lastedCreativeIds ) );
        }
    }

    createGroup( customCreatives: CustomCreative[], size: number ) {
        this.itemPerGroup = size;
        return customCreatives
            .map( ( x, index ) => {
                return index % size === 0 ? customCreatives.slice( index, index + size ) : null;
            } )
            .filter( x => x );
    }

    goToPreviousPage() {
        if ( this.pageIndex > 1 ) {
            console.log( 'goToPreviousPage');
            console.log( 'goToPreviousPage', this.groupedCustomCreatives);
            this.closeAllCreatives();
            this.pageIndex = this.pageIndex - 1;
            this.creativeEndIndex = this.creativeStartIndex - 1;
            this.creativeStartIndex = this.creativeStartIndex - this.maximumCreativePerPage;
            this.conditions.page = this.pageIndex;
            this.localizePaginationMessage();
            this.refreshCustomCreatives( this.campaignId, this.conditions.limit);
        }
    }

    goToNextPage() {
        console.log('goToPreviousPage', this.groupedCustomCreatives )
        if ( this.totalCreativeCount > this.maximumCreativePerPage &&
            this.pageIndex < Math.floor( this.totalCreativeCount / this.maximumCreativePerPage ) + 1 ) {
            this.closeAllCreatives();
            this.pageIndex = this.pageIndex + 1;
            this.creativeStartIndex = this.creativeEndIndex + 1;
            const maximumCreativesCount = this.creativeEndIndex + this.maximumCreativePerPage;
            this.creativeEndIndex = maximumCreativesCount > this.totalCreativeCount ? this.totalCreativeCount : maximumCreativesCount;
            this.conditions.page = this.pageIndex;
            this.localizePaginationMessage();
            this.refreshCustomCreatives( this.campaignId, this.conditions.limit);
        }
    }

    closeAllCreatives() {
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
    }

    isCustomCreativeVisibleForPaging(  ): boolean {
        return this.totalCreativeCount > this.maximumCreativePerPage;
    }

    localizePaginationMessage() {
        console.log('localizePaginationMessage', this.creativeStartIndex, this.creativeEndIndex, this.totalCreativeCount);
        const localizationParameters: { [key: string]: string } = {};
        localizationParameters.creativeStartIndex = this.creativeStartIndex.toString();
        localizationParameters.creativeEndIndex = this.creativeEndIndex.toString();
        localizationParameters.totalCreativeCount = this.totalCreativeCount.toString();
        this.localizationService.localizeWithParameters( this.paginationMessage, localizationParameters ).subscribe(
            localizedMessage => {
                this.localizedPaginationMessage = localizedMessage;
            } );
    }

    updateOnLanguageChange() {
        this.translate.onLangChange.subscribe( () => {
            this.localizePaginationMessage();
        } );
    }

    onChange( value: any ) {
        this.resetIndex();
        this.closeAllCreatives();
        const limit = Number( value.target.value );
        this.updatePaginationDetails( limit );
        this.conditions.limit = limit;
        this.localizePaginationMessage();
        this.refreshCustomCreatives( this.campaignId, limit );
    }

    resetIndex() {
        if ( this.pageIndex !== 1 ) {
            this.pageIndex = 1;
            this.creativeStartIndex = 1;
            this.conditions.page = this.pageIndex;
        }
    }

    initConditions() {
        console.log('initConditions run');
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.isMobileView ? this.maximumCreativePerPage = 10 : this.maximumCreativePerPage = 15;
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForMonthlyReport );
        let toDate: string = this.momentService.getDateToday();
        fromDate = this.momentService.formatUTCDateTime( fromDate + ' 00:00:00' );
        toDate = this.momentService.formatUTCDateTime( toDate + ' 23:59:59' );
        this.conditions = new CustomCreativeLinksSearchCondition( this.pageIndex || 1, this.maximumCreativePerPage, fromDate, toDate );
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
    }

    search() {
        const fromDate = this.momentService.formatUTCDateTime( this.dateRangePicker.startDate + ' 00:00:00' );
        const toDate = this.momentService.formatUTCDateTime( this.dateRangePicker.endDate + ' 23:59:59' );
        this.conditions.fromDate = fromDate;
        this.conditions.toDate = toDate;
        console.log( 'search', this.conditions.fromDate, this.conditions.toDate );
        this.refreshCustomCreatives( this.campaignId );
        this.closeAllCreatives();
        this.resetIndex();
        this.isShowingSearch = true;
    }

    onDateRangeSelected( momentRange: any ) {
        const fromDate = this.momentService.formatDate( momentRange.start );
        const toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker(fromDate, toDate);
    }

    setRangePicker(fromDate: string, toDate: string) {
        this.initDateRangePickerWithoutShowCalendar( fromDate, toDate );
    }

    refreshPickerRangeValue() {
        this.dateRangePicker.range = this.dateRangePicker.range.replace( '-', '~' ).trim();
        if ( this.pickerRangeSwitch ) {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter + this.refreshPickerRangeCharacter;
        } else {
            this.dateRangePicker.range = this.dateRangePicker.range + this.refreshPickerRangeCharacter;
        }
        this.pickerRangeSwitch = !this.pickerRangeSwitch;
    }
    download() {
        if ( this.customCreatives.length === 0 ) {
            return;
        }
        const customCreatives = this.customCreatives;
        const fromDate = this.datePipe.transform( this.conditions.fromDate, 'yyyy-MM-dd' );
        const toDate = this.datePipe.transform( this.conditions.toDate, 'yyyy-MM-dd' );
        const fileName = 'CustomCreatives_' + fromDate + '_' + toDate;
        const csv = customCreatives.map( ( creative ) => {
            const subIds = creative.subIds.length > 0 ? creative.subIds.map( ( subId ) => {
                return subId.name + '=' + subId.value;
            } ).join( ',' ) : EMPTY_CELL;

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

        new Angular5Csv( csv, fileName, options );

    }

    showHideSearchCondition() {
        this.isSearchingConditionExpanded = !this.isSearchingConditionExpanded;
        this.isExpanded.emit(this.isSearchingConditionExpanded);
    }
}

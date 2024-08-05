import { Component, EventEmitter, Input, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
    CustomCreative,
    CustomCreativeData,
    CustomCreativeLinksSearchCondition,
    DownloadCreative,
} from '../../models';
import {
    CountryService,
    CreativeService,
    DateRangePickerService,
    GoogleChartsService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    SiteService
} from '../../services';
import { DatePipe } from '@angular/common';
import { CREATIVE_IDS_KEY, EMPTY_CELL } from '../../constants/custom-creative/custom-creative';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';
import { Subscription } from 'rxjs/Subscription';
import { defaultPeriodForMonthlyReport, localStorageName } from '../../constants';
import subIds = localStorageName.subIds;
import { Router } from '@angular/router';

@Component( {
    selector: 'app-your-custom-list',
    templateUrl: './your-custom-list.component.html',
    styleUrls: ['./your-custom-list.component.scss']
} )

export class YourCustomListComponent implements OnInit, OnDestroy {

    constructor(
        protected creativeService: CreativeService,
        protected countryService: CountryService,
        protected googleChartsService: GoogleChartsService,
        protected localizationService: LocalizationService,
        protected siteService: SiteService,
        private translate: TranslateService,
        private datePipe: DatePipe,
        protected dateRangePickerService: DateRangePickerService,
        protected momentService: MomentService,
        protected localStorageService: LocalStorageService,
        private router: Router,
    ) {

    }
    dateRangePicker: any;
    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();
    @Input() autoOpenCreated: boolean;

    siteId: number;
    isCustomCreativeAvailable = false;
    zoneId: string;

    isSearchingConditionExpanded: boolean;
    pickerRangeSwitch = false;
    refreshPickerRangeCharacter = ' ';
    pages = [15, 30, 60];
    mobilePages = [10, 20, 40];
    customCreatives: CustomCreative[] = [];
    groupedCustomCreatives: CustomCreative[][] = [];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();

    isMobileView: boolean;

    allowedCreativeGroupPerPage: number;
    creativeStartIndex = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex = 1;
    totalPages: number;
    maximumCreativePerPage: number;
    paginationMessage = 'PaginationMessage {}';
    localizedPaginationMessage = '';
    itemPerGroup: number;
    isNoData = true;
    isShowingSearch = false;
    creativeBoxWidth: any;
    lastedCreativeIds: any[] = [];
    customCreativeSubscription: Subscription;
    isLoading = false;
    protected readonly localStorageName = localStorageName;
    protected readonly subIds = subIds;
    fromDate: string;
    toDate: string;
    fromDateForDownload: string;
    toDateForDownload: string;
    newestId: number;

    protected readonly Number = Number;
    showLoadingBtn: boolean;

    ngOnInit(): void {
        this.getIdFromStorage();
        this.initConditions();
        this.initDateRangePicker( this.fromDate, this.toDate );
        this.updateOnLanguageChange();
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.customCreativeSubscription = this.creativeService.currentPageCustomCreatives$
            .subscribe( ( data: CustomCreativeData ) => {
                this.customCreatives = data.content;
                if ( this.customCreatives.length > this.conditions.limit ) {
                    this.customCreatives = this.customCreatives.slice( 0, this.conditions.limit );
                    this.totalPages = Math.ceil( data.totalItems / this.conditions.limit );
                }
                if ( this.lastedCreativeIds.length > 0 ) {
                    const creativeIds = this.lastedCreativeIds.map( ( item ) => {
                        return item.creativeId;
                    } );
                    this.customCreatives.forEach( ( creative: CustomCreative ) => {
                        creative.isNew = creativeIds.indexOf( creative.id ) > -1;
                    } );
                }
                this.newestId = this.router.parseUrl( this.router.url ).queryParams['createdId'];
                if (this.newestId && this.autoOpenCreated) {
                    const creativeShouldOpen = this.customCreatives.find( ( creative: CustomCreative ) => creative.id === Number(this.newestId) );
                    if (creativeShouldOpen && creativeShouldOpen.isNew) {
                        this.openOnlySelectedCreative(creativeShouldOpen.id);
                        this.scrollTo(creativeShouldOpen.id);
                    }
                }
                this.totalCreativeCount = data.totalItems;
                this.isNoData = this.totalCreativeCount === 0;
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

    refreshCustomCreatives( campaignId: number, pageLimit?: number ) {
        this.isLoading = true;
        this.isMobileView ? this.conditions.limit = 10 : this.conditions.limit = 15;
        if ( pageLimit ) {
            this.conditions.limit = pageLimit;
        }
        this.customCreativeSubscription = this.creativeService.listCustomCreatives( this.siteId, campaignId, this.conditions )
            .subscribe( ( response: CustomCreativeData ) => {
                    if (response.content.length > 0) {  response.content.forEach( ( creative: CustomCreative ) => {
                        creative.isNew = this.lastedCreativeIds.indexOf( creative.id ) > -1;
                    } );
                    }
                    this.creativeService.currentPageCustomCreatives.next( response );
                    this.fromDateForDownload = this.fromDate;
                    this.toDateForDownload = this.toDate;
                    this.isLoading = false;
                },
                error => {
                    this.isLoading = false;
                } );
    }

    setGroupedCustomCreatives( customCreatives: CustomCreative[],
                               maximumCreativePerPage: number ) {
        if ( this.isMobileView ) {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 2 );
            this.updatePaginationDetails( maximumCreativePerPage );
        } else {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 3 );
            this.updatePaginationDetails( maximumCreativePerPage );
        }
    }

    updatePaginationDetails( maximumCreativePerPage: number ): void {
        this.maximumCreativePerPage = maximumCreativePerPage;
        this.creativeEndIndex = (this.creativeStartIndex + maximumCreativePerPage) - 1;
        if ( this.creativeEndIndex > this.totalCreativeCount ) {
            this.creativeEndIndex = this.totalCreativeCount;
        }
        this.allowedCreativeGroupPerPage = this.maximumCreativePerPage / this.itemPerGroup;
        this.localizePaginationMessage();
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
    closeAllCreatives() {
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
    }

    localizePaginationMessage() {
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
        this.conditions.limit = limit;
        this.updatePaginationDetails(limit);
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
        this.countryService.getZoneId().subscribe(
            ( res: string ) => {
                this.zoneId = res;
            }
        );
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.isMobileView ? this.maximumCreativePerPage = 10 : this.maximumCreativePerPage = 15;
        this.fromDate = this.momentService.getDateDaysBefore( defaultPeriodForMonthlyReport );
        this.toDate = this.momentService.getDateToday();
        this.fromDateForDownload = this.fromDate;
        this.toDateForDownload = this.toDate;
        const fromDate = this.momentService.createDateParameter(this.fromDate, this.zoneId);
        const toDate = this.momentService.createDateParameter( this.momentService.addDays( this.toDate, 1 ), this.zoneId );
        this.conditions = new CustomCreativeLinksSearchCondition( this.pageIndex || 1, this.maximumCreativePerPage, fromDate, toDate );
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
    }

    search() {
        const fromDate = this.momentService.createDateParameter( this.fromDate, this.zoneId);
        const toDate = this.momentService.createDateParameter( this.momentService.addDays( this.toDate, 1 ), this.zoneId );
        this.conditions.fromDate = fromDate;
        this.conditions.toDate = toDate;
        this.closeAllCreatives();
        this.resetIndex();
        this.isShowingSearch = true;
        this.refreshCustomCreatives( this.campaignId, this.conditions.limit );
    }

    onDateRangeSelected( momentRange: any ) {
        this.fromDate = this.momentService.formatDate( momentRange.start );
        this.toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker( this.fromDate, this.toDate );
    }

    initDateRangePickerWithoutShowCalendar( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptionsForCustomCreativeSearch( fromDate, toDate, false );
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
        this.showLoadingBtn = true;
        if ( this.customCreatives.length === 0 ) {
            return;
        }
        const conditionsWithoutPaging = {
            ...this.conditions,
            page: null,
            limit: null,
        };
        this.creativeService.listCustomCreatives( this.siteId, this.campaignId, conditionsWithoutPaging )
            .subscribe( ( response: CustomCreativeData ) => {
                    const customCreatives = response.content;
                    const fromDate = this.datePipe.transform( this.fromDateForDownload, 'yyyy-MM-dd' );
                    const toDate = this.datePipe.transform( this.toDateForDownload, 'yyyy-MM-dd' );
                    const fileName = 'CustomCreatives_' + fromDate + '_' + toDate;
                    const csv = customCreatives.map( ( creative ) => {
                        const creativeSubIds = creative.subIds.length > 0 ? creative.subIds.map( ( subId ) => {
                            return subId.name + '=' + subId.value;
                        } ).join( ',' ) : EMPTY_CELL;

                        return new DownloadCreative(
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
                            creativeSubIds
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
                    setTimeout( () => {
                        this.showLoadingBtn = false;
                    }, 1000 );
                },
                error => {
                    // this.isLoading = false;
                    this.showLoadingBtn = false;
                } );
    }

    showHideSearchCondition() {
        this.isSearchingConditionExpanded = !this.isSearchingConditionExpanded;
    }

    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
    }

    setRangePicker( fromDate: string, toDate: string ) {
        this.initDateRangePickerWithoutShowCalendar( fromDate, toDate );
    }

    pageChanged( $event: any ) {
        this.pageIndex = $event;
        this.conditions.page = this.pageIndex;
        this.creativeStartIndex = ( this.pageIndex - 1 ) * this.conditions.limit + 1;
        this.creativeEndIndex = this.pageIndex * this.conditions.limit;
        this.refreshCustomCreatives( this.campaignId, this.conditions.limit );
    }

    closePanel() {
        this.newestId = null;
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
    }
    private scrollTo( id: number ) {
        setTimeout(() => {
        const element = document.getElementById( id.toString());
        if ( element ) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition - 100;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        }, 100);
    }
}

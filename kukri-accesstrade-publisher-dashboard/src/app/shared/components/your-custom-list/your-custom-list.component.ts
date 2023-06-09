import { Component, EventEmitter, Input, OnDestroy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CustomCreative, CustomCreativeLinksSearchCondition, DownloadCreative, } from '../../models';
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
import { localStorageName } from "../../constants";
import subIds = localStorageName.subIds;
@Component( {
    selector: 'app-your-custom-list',
    templateUrl: './your-custom-list.component.html',
    styleUrls: ['./your-custom-list.component.scss']
} )

export class YourCustomListComponent extends DateBasedReportComponent implements OnDestroy{

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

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
    isDisplayPagination = false;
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

    ngOnInit(): void {
        this.getIdFromStorage();
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.getCustomCreatives();
    }

    ngOnDestroy(): void {
        this.customCreativeSubscription.unsubscribe();
    }

    getIdFromStorage() {
        const ids = this.localStorageService.getStringItem( CREATIVE_IDS_KEY );
        ids ? this.lastedCreativeIds = JSON.parse( ids ) : this.lastedCreativeIds = [];
    }
    getCustomCreatives() {
        this.isLoading = true;
        this.customCreativeSubscription = this.creativeService.allCustomCreatives$
            .subscribe( ( customCreatives: CustomCreative[] ) => {
                    this.customCreatives = customCreatives.sort( ( a, b ) => {
                        return b.id - a.id;
                    } );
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
                    this.totalCreativeCount = this.customCreatives.length;
                    this.isNoData = this.totalCreativeCount === 0;
                    this.isShowingSearch = !this.isNoData;
                    this.setGroupedCustomCreatives(this.customCreatives, 15, 10);
                    this.initConditions();
                    this.setRangePicker();
                    this.updateOnLanguageChange();
                    this.isLoading = false;
                },
                error => {
                    this.isLoading = false;
                } );
    }

    setGroupedCustomCreatives( customCreatives: CustomCreative[],
                               maximumCreativePerPage: number,
                               maximumCreativePerPageForMobile: number ) {
        if ( this.isMobileView ) {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 2 );
            this.updatePaginationDetails( maximumCreativePerPageForMobile );
        } else {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 3 );
            this.updatePaginationDetails( maximumCreativePerPage );
        }
    }

    updatePaginationDetails( maximumCreativePerPage: number ): void {
        this.maximumCreativePerPage = maximumCreativePerPage;
        this.creativeEndIndex = maximumCreativePerPage;
        this.allowedCreativeGroupPerPage = this.maximumCreativePerPage / this.itemPerGroup;
        this.totalCreativeCount = this.customCreativesFilter.length > 0 ?
            this.customCreativesFilter.length : this.totalCreativeCount;
        this.isDisplayPagination = this.totalCreativeCount > this.creativeEndIndex;
        if ( this.isDisplayPagination ) {
            this.localizePaginationMessage();
        }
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
                    this.setGroupedCustomCreatives(this.customCreatives, 15, 10);
                    this.initConditions();
                    this.setRangePicker();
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
            this.closeAllCreatives();
            this.pageIndex = this.pageIndex - 1;
            this.creativeEndIndex = this.creativeStartIndex - 1;
            this.creativeStartIndex = this.creativeStartIndex - this.maximumCreativePerPage;
            this.localizePaginationMessage();
        }
    }

    goToNextPage() {
        if ( this.totalCreativeCount > this.maximumCreativePerPage &&
            this.pageIndex < Math.floor( this.totalCreativeCount / this.maximumCreativePerPage ) + 1 ) {
            this.closeAllCreatives();
            this.pageIndex = this.pageIndex + 1;
            this.creativeStartIndex = this.creativeEndIndex + 1;
            const maximumCreativesCount = this.creativeEndIndex + this.maximumCreativePerPage;
            this.creativeEndIndex = maximumCreativesCount > this.totalCreativeCount ? this.totalCreativeCount : maximumCreativesCount;
            this.localizePaginationMessage();
        }
    }

    closeAllCreatives() {
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
    }

    isCustomCreativeVisibleForPaging( index: number ): boolean {
        return index >= (this.pageIndex * this.allowedCreativeGroupPerPage) - this.allowedCreativeGroupPerPage &&
            index < this.pageIndex * this.allowedCreativeGroupPerPage;
    }

    localizePaginationMessage() {
        this.totalCreativeCount = this.customCreativesFilter.length > 0 ?
            this.customCreativesFilter.length : this.totalCreativeCount;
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
        this.updatePaginationDetails( Number( value.target.value ) );
        this.isDisplayPagination = true;
        this.localizePaginationMessage();
    }

    resetIndex() {
        if ( this.pageIndex !== 1 ) {
            this.pageIndex = 1;
            this.creativeStartIndex = 1;
        }
    }

    initConditions() {
        if ( this.isShowingSearch ) {
            const toDate: string = this.momentService.getMoment();
            this.conditions.fromDate = this.conditions.fromDate ?
                this.datePipe.transform( this.conditions.fromDate, 'yyyy-MM-dd' ) : toDate;
            this.conditions.toDate = toDate;
            this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
        }
    }

    search() {
        if (this.conditions) {
            this.closeAllCreatives();
            this.resetIndex();
            const fromDate = this.conditions.fromDate;
            const toDate = this.conditions.toDate;
            if (this.conditions.keyword) {
                this.customCreativesFilter = this.customCreatives.filter(item => {
                    const creativeName = item.name ? item.name.toLowerCase() : '';
                    return creativeName.includes(this.conditions.keyword.toLowerCase()) &&
                        this.momentService.compareIsBetweenTwoDates(item.createdOn, fromDate, toDate);
                });
            } else {
                this.customCreativesFilter = this.customCreatives.filter(item => {
                    return this.momentService.compareIsBetweenTwoDates(item.createdOn, fromDate, toDate);
                });
            }
            this.isNoData = this.customCreativesFilter.length === 0;
            this.isShowingSearch = true;
            this.setGroupedCustomCreatives(this.customCreativesFilter, 15, 10);
            if (this.isNoData) {
                this.isDisplayPagination = false;
            }
        }
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker();
    }

    setRangePicker() {
        this.initDateRangePickerWithoutShowCalendar( this.conditions.fromDate, this.conditions.toDate );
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
        const customCreatives = this.groupedCustomCreatives.reduce( ( acc, val ) => acc.concat( val ), [] );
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

    protected readonly localStorageName = localStorageName;
    protected readonly subIds = subIds;
}

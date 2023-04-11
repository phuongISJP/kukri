import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
    ADDITIONAL_SUB_ID,
    defaultAcceptedLandingUrlsPattern,
    reportColumnType,
    siteSubIdLimit,
    TAB_VALUE
} from '../../constants';
import {
    AcceptedUrl,
    AcceptedUrls,
    AdditionalSubId,
    CustomCreative, 
    CustomCreativeLinksSearchCondition,
    Item,
    ItemGroup,
    SubId,
    SubIdGroup
} from '../../models';
import { OriginalCreativeDetails } from '../../models/campaigns/creatives/original-creative-details.model';
import {
    CampaignService,
    CountryService,
    CreativeService,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    LocalizationService,
    MomentService,
    PublisherAccountService,
    ReportService,
    SiteService
} from '../../services';
import {DatePipe} from '@angular/common';
import {
    DateBasedReportComponent
} from '../../../dashboard/sites/reports/date-based-report.component';
import {forkJoin} from "rxjs/observable/forkJoin";
import string = reportColumnType.string;

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.css']
} )

export class CustomCreativeLinksComponent extends DateBasedReportComponent {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean;
    showSubIds: boolean = false;

    isSearchingConditionExpanded: boolean;
    pickerRangeSwitch = false;
    refreshPickerRangeCharacter = ' ';
    isExpanded = new EventEmitter<boolean>();
    pages: Array<number> = [15, 30, 60];
    mobilePages: Array<number> = [10, 20, 40];

    originalCreatives: ItemGroup[] = [];
    selectedOriginalCreative: Item = new ItemGroup( "", undefined );

    customCreatives: CustomCreative[] = [];
    customCreativesFilter: CustomCreative[] = [];
    groupedCustomCreatives: CustomCreative[][] = [];
    conditions: CustomCreativeLinksSearchCondition = new CustomCreativeLinksSearchCondition();

    subIdTabSelected: number = 0;
    subIds: SubId[] = [];
    acceptedUrls: AcceptedUrls;
    acceptedLandingUrlsPattern: string;
    acceptedImageUrlsPattern: string;
    utms: AdditionalSubId[] = [];
    targets: AdditionalSubId[] = [];
    opts: AdditionalSubId[] = [];
    umtsTabLabel = ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL;
    targetTabLabel = ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL;
    optTabLabel = ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL;
    customTabLabel = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
    selectedIndex: number = 0;
    maxLengthErrorMessage: string = ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE;
    characterErrorMessage: string = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;

    createdCustomCreative: CustomCreative = new CustomCreative();
    isDisplayCreatedCreative: boolean = false;
    isUtmSubIdTabValid: boolean = true;
    isTargetSubIdTabValid: boolean = true;
    isOptSubIdTabValid: boolean = true;
    isCustomSubIdTabValid: boolean = true;
    isMobileView: boolean;
    creativeBoxWidth: number;

    allowedCreativeGroupPerPage: number;
    isDisplayPagination: boolean = false;
    creativeStartIndex: number = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex: number = 1;
    maximumCreativePerPage: number;
    isVisibleAcceptedUrlFormat = false;
    landingUrls: AcceptedUrl[] = [];
    landingUrlsPlaceHolder: string = '';
    imageUrlsPlaceHolder: string = '';
    paginationMessage = 'PaginationMessage {}';
    localizedPaginationMessage = '';
    itemPerGroup: number;
    isNoData = true;
    isShowingSearch = false;
    createdOnWithZoneTime = '';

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
        publisherAccountService: PublisherAccountService
    ) {
        super(creativeService, siteService, campaignService, dateRangePickerService,
            momentService, googleChartsService, reportService, localizationService,
            fileService, countryService, publisherAccountService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();

        if (!this.isCustomCreativeAvailable) {
            this.creativeService.listOriginalCreatives(this.siteId, this.campaignId)
                .subscribe((originalCreatives: OriginalCreativeDetails[]) => {
                this.originalCreatives = originalCreatives
                    .map(originalCreative => new ItemGroup(originalCreative.name, originalCreative.landingUrl));
                if (this.newCustomCreative.isQuickLink) {
                    this.selectedOriginalCreative = this.originalCreatives[0];
                } else {
                    const selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;
                    if ( selectedOriginalCreative ) {
                        this.selectedOriginalCreative = selectedOriginalCreative;
                    }
                }
            });
        }

        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap( ( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                this.countryService.getZoneId().subscribe(
                    (zoneId: string) => {
                        this.zoneId = zoneId;
                        this.createdOnWithZoneTime = this.momentService.convertDateTimeWithTimezone(
                            this.customCreatives[0].createdOn, zoneId);
                    }
                );
                this.totalCreativeCount = this.customCreatives.length;
                this.isNoData = this.totalCreativeCount === 0;
                this.isShowingSearch = !this.isNoData;
                this.setGroupedCustomCreatives(this.customCreatives, 15, 10);
                return this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId );
            } ).flatMap( ( acceptedUrls: AcceptedUrls ) => {
                this.acceptedUrls = acceptedUrls;
                const acceptedLandingUrlsPatterns: string[] = [];
                const acceptedImageUrlsPatterns: string[] = [];
                this.acceptedUrls.landingUrls.forEach(item => acceptedLandingUrlsPatterns.push(item.validationValue));
                this.acceptedUrls.imageUrls.forEach(item => acceptedImageUrlsPatterns.push(item.validationValue));
                this.landingUrlsPlaceHolder = this.acceptedUrls.landingUrls.map(item => item.displayValue).join(', ');
                this.imageUrlsPlaceHolder = this.acceptedUrls.imageUrls.map(item => item.displayValue).join(', ');
                this.acceptedLandingUrlsPattern = acceptedLandingUrlsPatterns.join( '|' );
                this.acceptedImageUrlsPattern = acceptedImageUrlsPatterns.join( '|' );
                if ( !this.acceptedLandingUrlsPattern.trim() ) {
                    this.acceptedLandingUrlsPattern = defaultAcceptedLandingUrlsPattern;
                }
                if ( !this.acceptedImageUrlsPattern.trim() ) {
                    this.acceptedImageUrlsPattern = defaultAcceptedLandingUrlsPattern;
                }
                return this.siteService.listSubIds( this.siteId );
            } ).subscribe( ( subIdGroup: SubIdGroup ) => {
                for ( let i = 0; i < siteSubIdLimit; i++ ) {
                    if ( subIdGroup.subIds[i] ) {
                        this.subIds.push( subIdGroup.subIds[i] );
                    } else {
                        this.subIds.push( new SubId() );
                    }
                }
                this.initConditions();
                this.setRangePicker();
                this.setDefaultLabelCustomSubIds();
                this.updateOnLanguageChange();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            });
        this.generateSubIdAdditional();
    }

    setGroupedCustomCreatives(customCreatives: CustomCreative[],
                              maximumCreativePerPage: number,
                              maximumCreativePerPageForMobile: number) {
        if ( this.isMobileView ) {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 2 );
            this.updatePaginationDetails(maximumCreativePerPageForMobile);
        } else {
            this.groupedCustomCreatives = this.createGroup( customCreatives, 3 );
            this.updatePaginationDetails(maximumCreativePerPage);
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

    setDefaultLabelCustomSubIds(): void {
        this.subIds.forEach( ( item, index ) => {
            item.label = 'Custom Sub ID ' + ++index;
        } );
    }

    validateOriginalCreative( creativeNameValidation: any ) {
        return this.validatorDefaultField( creativeNameValidation );
    }

    validateDefaultFields(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any ): boolean {
        return this.validatorDefaultField( landingUrlValidation ) && this.validatorDefaultField( creativeNameValidation ) && this.validatorDefaultField( imageUrlValidation );
    }

    validateUtmSubIds() {
        this.isUtmSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.utms );
    }

    validateTargetSubIds() {
        this.isTargetSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.targets );
    }

    validateOptSubIds() {
        this.isOptSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.opts );
    }

    validateCustomSubIds() {
        this.isCustomSubIdTabValid = this.validatorAllCustomSubId();
    }

    validatorDefaultField( creativeValidation: any ): boolean {
        if ( creativeValidation ) {
            if ( creativeValidation.required || creativeValidation.url || creativeValidation.pattern ) {
                return false;
            }
        } return true
    }

    validatorMaxLengthOfSubId( text: string ): boolean {
        return text && text.length > ADDITIONAL_SUB_ID.INPUT_MAX_LENGTH;;
    }

    validatorCharacterOfSubId( text: string ): boolean {
        return !ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_REGEX.test( text );
    }

    validatorAllAdditionalSubIdsBy( additionalSubIds: AdditionalSubId[] ): boolean {
        for ( let subId of additionalSubIds ) {
            if ( this.validatorCharacterOfSubId( subId.value ) || this.validatorMaxLengthOfSubId( subId.value ) ) {
                return false;
            }
        } return true;
    }

    validatorAllCustomSubId(): boolean {
        for ( let subId of this.subIds ) {
            if ( ( !subId.name && subId.value ) || this.hasDuplicates( subId.name ) || this.validatorCharacterOfSubId( subId.name ) || this.validatorMaxLengthOfSubId( subId.name ) || subId.name && !subId.value || this.validatorCharacterOfSubId( subId.value ) || this.validatorMaxLengthOfSubId( subId.value ) ) {
                return false;
            }
        } return true;
    }

    generateByOriginalCreative() {
        this.setOriginalCreative();
        this.generate();
    }

    generate() {
        this.isLoading = true;
        this.newCustomCreative.subIds = [];
        this.setAdditionalSubIdsItem( this.utms );
        this.setAdditionalSubIdsItem( this.targets );
        this.setAdditionalSubIdsItem( this.opts );
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( this.subIds[i] && this.subIds[i].name && this.subIds[i].value ) {
                this.newCustomCreative.subIds.push( new Item( this.subIds[i].name, this.subIds[i].value ) );
            }
        }
        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative )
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
                }
                this.showSubIds = false;
                this.localizePaginationMessage();
                this.isDisplayCreatedCreative = true;
                this.isLoading = false;
            } );
    }

    cleanUpSubIdFields( selectedSubIdTab: number ): void {
        switch ( selectedSubIdTab ) {
            case 0:
                this.utms = this.initAdditionalSubId( ADDITIONAL_SUB_ID.UTMS );
                this.isUtmSubIdTabValid = true;
                break;
            case 1:
                this.targets = this.initAdditionalSubId( ADDITIONAL_SUB_ID.TARGETS );
                this.isTargetSubIdTabValid = true;
                break;
            case 2:
                this.opts = this.initAdditionalSubId( ADDITIONAL_SUB_ID.OPTS );
                this.isOptSubIdTabValid = true;
                break;
            case 3:
                this.subIds = this.subIds.map( item => new SubId() );
                this.setDefaultLabelCustomSubIds();
                this.isCustomSubIdTabValid = true;
                break;
            default:
                break;
        }
    }

    initAdditionalSubId( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.map( item => new AdditionalSubId( item.label, item.placeHolder ) );
    }

    setOriginalCreative() {
        if ( !this.isCustomCreativeAvailable ) {
            if ( this.selectedOriginalCreative ) {
                this.newCustomCreative.landingUrl = this.selectedOriginalCreative.value.toString();
            }
        }
    }

    setAdditionalSubIdsItem( additionalSubIds: AdditionalSubId[] ) {
        additionalSubIds.filter( subId => subId.value ).forEach( subId => {
            this.newCustomCreative.subIds.push( new Item( subId.label, subId.value ) );
        } );
    }

    onOriginalCreativeChanged( selectedOriginalCreative ) {
        this.selectedOriginalCreative = selectedOriginalCreative;
    }

    hasDuplicates( name: string ) {
        return name !== "" && this.subIds.filter( subId => subId.name == name ).length > 1;;
    }

    openOnlySelectedCreative( i: number ) {
        var targetCreativeStatus = this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks;
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
        this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks = !targetCreativeStatus
    }

    createGroup( customCreatives: CustomCreative[], size: number ) {
        this.itemPerGroup = size;
        return customCreatives
            .map( ( x, index ) => {
                return index % size === 0 ? customCreatives.slice( index, index + size ) : null;
            } )
            .filter( x => x );
    }

    isSelectedSubIdTabEmpty() {
        switch ( this.subIdTabSelected ) {
            case TAB_VALUE.UTM_TAB:
                return this.isAdditionalSubIdsEmpty( this.utms );
            case TAB_VALUE.TARGET_TAB:
                return this.isAdditionalSubIdsEmpty( this.targets );
            case TAB_VALUE.OTP_TAB:
                return this.isAdditionalSubIdsEmpty( this.opts );
            case TAB_VALUE.CUSTOM_Tab:
                return this.isSubIdsEmpty( );
            default:
                return false;
        }
    }

    isAdditionalSubIdsEmpty( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.every( subId => subId.value.length == 0 );
    }

    isSubIdsEmpty( ) {
        return this.subIds.every( subId => ( subId.name.length == 0 && subId.value.length == 0 ) );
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

    closeAllCreatives(){
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false ); 
    }

    isCustomCreativeVisibleForPaging( index: number ): boolean {
        return index >= ( this.pageIndex * this.allowedCreativeGroupPerPage ) - this.allowedCreativeGroupPerPage &&
            index < this.pageIndex * this.allowedCreativeGroupPerPage;
    }
 
    openAcceptedUrlFormat(urls: AcceptedUrl[]) {
        this.isVisibleAcceptedUrlFormat = true;
        this.landingUrls = urls
    }

    closeAcceptedUrlFormat() {
        this.isVisibleAcceptedUrlFormat = false;
      }

    private generateSubIdAdditional(): void {
        this.utms = this.initAdditionalSubId( ADDITIONAL_SUB_ID.UTMS );
        this.targets = this.initAdditionalSubId( ADDITIONAL_SUB_ID.TARGETS );
        this.opts = this.initAdditionalSubId( ADDITIONAL_SUB_ID.OPTS );
    }

    localizePaginationMessage() {
        this.totalCreativeCount = this.customCreativesFilter.length > 0 ?
            this.customCreativesFilter.length : this.totalCreativeCount;
        const localizationParameters: { [key: string]: string } = {};
        localizationParameters["creativeStartIndex"] = this.creativeStartIndex.toString();
        localizationParameters["creativeEndIndex"] = this.creativeEndIndex.toString();
        localizationParameters["totalCreativeCount"] = this.totalCreativeCount.toString();
        this.localizationService.localizeWithParameters( this.paginationMessage, localizationParameters ).subscribe(
            localizedMessage => {
                this.localizedPaginationMessage = localizedMessage;
            });
    }

    updateOnLanguageChange() {
        this.translate.onLangChange.subscribe(() => {
            this.localizePaginationMessage();
        });
    }
    
    changeTab(){
        this.validateUtmSubIds();
        this.validateTargetSubIds();
        this.validateOptSubIds();
        this.validateCustomSubIds();
    }

    onChange(value: any) {
        this.resetIndex();
        this.closeAllCreatives();
        this.updatePaginationDetails(Number(value.target.value));
        this.isDisplayPagination = true;
        this.localizePaginationMessage();
    }

    convertStringToDateWithFormatted(date: string): Date {
        return new Date(this.datePipe.transform(date, 'yyyy-MM-dd'));
    }

    resetIndex() {
        if (this.pageIndex !== 1) {
            this.pageIndex = 1;
            this.creativeStartIndex = 1;
        }
    }

    initConditions() {
        if (this.isShowingSearch) {
            const toDate: string = this.momentService.getMoment();
            this.conditions.fromDate = this.createdOnWithZoneTime ?
                this.datePipe.transform(this.createdOnWithZoneTime, 'yyyy-MM-dd') : toDate;
            this.conditions.toDate = toDate;
            this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
        }
    }

    search() {
        if (this.conditions) {
            this.closeAllCreatives();
            this.resetIndex();
            const fromDate = this.conditions.fromDate === this.createdOnWithZoneTime
                ? this.customCreatives[0].createdOn : new Date(this.conditions.fromDate);
            const toDate = new Date(this.conditions.toDate);
            if (this.conditions.keyword) {
                this.customCreativesFilter = this.customCreatives.filter(item => {
                    const createdOn = this.convertStringToDateWithFormatted(item.createdOn);
                    return item.name.includes(this.conditions.keyword) &&
                        (createdOn >= fromDate && createdOn <= toDate);
                });
            } else {
                this.customCreativesFilter = this.customCreatives.filter(item => {
                    const createdOn = this.convertStringToDateWithFormatted(item.createdOn);
                    return (createdOn >= fromDate && createdOn <= toDate);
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

    showHideSearchCondition() {
        this.isSearchingConditionExpanded = !this.isSearchingConditionExpanded;
        this.isExpanded.emit(this.isSearchingConditionExpanded);
    }

    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
        this.setRangePicker();
    }

    setRangePicker() {
        this.initDateRangePickerWithoutShowCalendar(this.conditions.fromDate, this.conditions.toDate);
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
}
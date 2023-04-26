import {Component, Input} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
    siteSubIdLimit,
    ADDITIONAL_SUB_ID,
} from '../../constants';
import {
    AcceptedUrl,
    CustomCreative,
    SubId,
    SubIdGroup
} from '../../models';
import { CreativeService, GoogleChartsService, LocalizationService, SiteService } from '../../services';

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.css']
} )

export class CustomCreativeLinksComponent {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean = false;

    customCreatives: CustomCreative[] = [];
    groupedCustomCreatives: CustomCreative[][] = [];

    subIds: SubId[] = [];
    maxLengthErrorMessage: string = ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE;
    characterErrorMessage: string = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;

    createdCustomCreative: CustomCreative = new CustomCreative();
    isDisplayCreatedCreative: boolean = false;
    isMobileView: boolean;
    creativeBoxWidth: number;

    readonly allowedCreativeGroupPerPage: number = 5;
    isDisplayPagination: boolean = true;
    creativeStartIndex: number = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex: number = 1;
    maximumCreativePerPage: number;
    paginationMessage : string = "PaginationMessage {}";
    localizedPaginationMessage : string = "";   

    constructor(
        private creativeService: CreativeService,
        private googleChartsService: GoogleChartsService,
        private localizationService: LocalizationService,
        private siteService: SiteService,
        private translate: TranslateService
    ) {

     }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        console.log('isCustomCreativeAvailable', this.isCustomCreativeAvailable);
        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .subscribe( ( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                this.totalCreativeCount = this.customCreatives.length;
                this.setGroupedCustomCreatives();
                this.updateOnLanguageChange();
                this.isLoading = false;
            },
                error => {
                    this.isLoading = false;
                } );
    }

    setGroupedCustomCreatives() {
        if ( this.isMobileView ) {
            this.groupedCustomCreatives = this.createGroup( 2 );
            this.updatePaginationDetails(2);
        } else {
            this.groupedCustomCreatives = this.createGroup( 3 );
            this.updatePaginationDetails(3);
        }
    }

    updatePaginationDetails( creativeCount: number ): void {
        this.maximumCreativePerPage = this.allowedCreativeGroupPerPage * creativeCount;
        this.creativeEndIndex = this.allowedCreativeGroupPerPage * creativeCount * this.pageIndex;
        this.isDisplayPagination = this.totalCreativeCount > this.creativeEndIndex;
        if ( this.isDisplayPagination ) {
            this.localizePaginationMessage();
        }
    }

    generate(data: CustomCreative) {
        console.log('generate data', data);
        this.isLoading = true;
        this.creativeService.generateCustomCreative( this.siteId, this.campaignId, data )
            .subscribe( ( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                this.createdCustomCreative = response.data;
                if ( response.isStatusOk ) {
                    console.log('createdCustomCreative',this.createdCustomCreative);
                    this.customCreatives.push( this.createdCustomCreative );
                    this.totalCreativeCount = this.customCreatives.length;
                    this.newCustomCreative = new CustomCreative();
                    this.setGroupedCustomCreatives();
                }
                this.localizePaginationMessage();
                this.isDisplayCreatedCreative = true;
                this.isLoading = false;
            } );
    }

    openOnlySelectedCreative( i: number ) {
        var targetCreativeStatus = this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks;
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false );
        this.customCreatives.find( customCreative => customCreative.id === i ).isDisplayCreativeLinks = !targetCreativeStatus
    }

    createGroup( size: number ) {
        return this.customCreatives
            .map( ( x, index ) => {
                return index % size === 0 ? this.customCreatives.slice( index, index + size ) : null;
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
            let maximumCreativesCount = this.creativeEndIndex + this.maximumCreativePerPage;
            this.creativeEndIndex = maximumCreativesCount > this.totalCreativeCount ? this.totalCreativeCount : maximumCreativesCount;
            this.localizePaginationMessage();
        }
    }

    closeAllCreatives(){
        this.customCreatives.forEach( customCreative => customCreative.isDisplayCreativeLinks = false ); 
    }

    isCustomCreativeVisibleForPaging( index: number ): boolean {
        return index >= ( this.pageIndex * this.allowedCreativeGroupPerPage ) - this.allowedCreativeGroupPerPage &&
            index < this.pageIndex * this.allowedCreativeGroupPerPage
    }
 
    localizePaginationMessage() {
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
}
import {Component, Input, ViewEncapsulation} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit,
    ADDITIONAL_SUB_ID,
    TAB_VALUE
} from '../../constants';
import {
    AcceptedUrl,
    AcceptedUrls,
    AdditionalSubId,
    CustomCreative,
    Item,
    ItemGroup,
    SubId,
    SubIdGroup
} from '../../models';
import { OriginalCreativeDetails } from '../../models/campaigns/creatives/original-creative-details.model';
import { CreativeService, GoogleChartsService, LocalizationService, SiteService } from '../../services';

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.css'],
    encapsulation: ViewEncapsulation.None
} )

export class CustomCreativeLinksComponent {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input()  newCustomCreative: CustomCreative = new CustomCreative();

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean;
    showSubIds: boolean = false;

    originalCreatives: ItemGroup[] = [];
    selectedOriginalCreative: Item = new ItemGroup( "", undefined );

    customCreatives: CustomCreative[] = [];
    groupedCustomCreatives: CustomCreative[][] = [];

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

    readonly allowedCreativeGroupPerPage: number = 5;
    isDisplayPagination: boolean = true;
    creativeStartIndex: number = 1;
    creativeEndIndex: number;
    totalCreativeCount: number;
    pageIndex: number = 1;
    maximumCreativePerPage: number;
    isVisibleAcceptedUrlFormat = false;
    landingUrls: AcceptedUrl[]=[];
    paginationMessage : string = "PaginationMessage {}";
    localizedPaginationMessage : string = "";

    constructor(
        private creativeService: CreativeService,
        private googleChartsService: GoogleChartsService,
        private localizationService: LocalizationService,
        private siteService: SiteService,
        private translate: TranslateService
    ) { }

    ngOnInit() {
        this.isLoading = true;
        console.log(this.newCustomCreative);
        console.log(this.newCustomCreative.selectedOriginalCreative);
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();

/*        if ( !this.isCustomCreativeAvailable ) {
            this.selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;
            if ( !this.selectedOriginalCreative ) {
                this.selectedOriginalCreative = new ItemGroup( "", undefined );
            }
            if ( this.newCustomCreative.isQuickLink ) {
                this.creativeService.listOriginalCreatives( this.siteId, this.campaignId ).subscribe(( originalCreatives: OriginalCreativeDetails[] ) => {
                    this.originalCreatives = originalCreatives.map( originalCreative => new ItemGroup( originalCreative.name, originalCreative.landingUrl ) );
                });
        }
        }
*/      
   
        if (!this.isCustomCreativeAvailable) {
            this.creativeService.listOriginalCreatives(this.siteId, this.campaignId).subscribe((originalCreatives: OriginalCreativeDetails[]) => {
                this.originalCreatives = originalCreatives.map(originalCreative => new ItemGroup(originalCreative.name, originalCreative.landingUrl));
                if(this.newCustomCreative.isQuickLink){
                    this.selectedOriginalCreative = this.originalCreatives[0];
                } else {
                    const selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;;
                    if ( selectedOriginalCreative ) {
                        this.selectedOriginalCreative = selectedOriginalCreative;
                    }
                }
            });
        }
        
        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap( ( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                this.totalCreativeCount = this.customCreatives.length;
                this.setGroupedCustomCreatives();
                return this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId );
            } ).flatMap( ( acceptedUrls: AcceptedUrls ) => {
                this.acceptedUrls = acceptedUrls;
                let acceptedLandingUrlsPatterns: string[] = [];
                let acceptedImageUrlsPatterns: string[] = [];
                for ( let i: number = 0; i < this.acceptedUrls.landingUrls.length; i++ ) {
                    acceptedLandingUrlsPatterns.push( this.acceptedUrls.landingUrls[i].validationValue );
                }

                for ( let i: number = 0; i < this.acceptedUrls.imageUrls.length; i++ ) {
                    acceptedImageUrlsPatterns.push( this.acceptedUrls.imageUrls[i].validationValue );
                }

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
                for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                    if ( subIdGroup.subIds[i] ) {
                        this.subIds.push( subIdGroup.subIds[i] );
                    } else {
                        this.subIds.push( new SubId() );
                    }
                }
                this.setDefaultLabelCustomSubIds();
                this.updateOnLanguageChange();
                this.isLoading = false;
            },
                error => {
                    this.isLoading = false;
                } );
        this.generateSubIdAdditional();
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
                this.isDisplayCreatedCreative = true;
                if ( response.isStatusOk ) {
                    this.customCreatives.push( this.createdCustomCreative );
                    this.totalCreativeCount = this.customCreatives.length;
                    this.newCustomCreative = new CustomCreative();
                    this.setGroupedCustomCreatives();
                }
                this.showSubIds = false;
                this.localizePaginationMessage();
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

    createGroup( size: number ) {
        return this.customCreatives
            .map( ( x, index ) => {
                return index % size === 0 ? this.customCreatives.slice( index, index + size ) : null;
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
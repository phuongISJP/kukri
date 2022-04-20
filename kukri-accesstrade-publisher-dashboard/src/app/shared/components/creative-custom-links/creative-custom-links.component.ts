import {Component, Input, ViewEncapsulation} from '@angular/core';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit,
    ADDITIONAL_SUB_ID,
    TAB_VALUE,
    creativeType
} from '../../constants';
import {
    AdditionalSubId,
    AcceptedUrls,
    CustomCreative,
    Item,
    ItemGroup,
    SubId,
    SubIdGroup,
    CreativeLinks
} from '../../models';
import { OriginalCreativeDetails } from '../../models/campaigns/creatives/original-creative-details.model';
import { CreativeService, GoogleChartsService, SiteService } from '../../services';


@Component( {
    selector: 'app-creative-custom-links',
    templateUrl: './creative-custom-links.component.html',
    styleUrls: ['./creative-custom-links.component.css'],
    encapsulation: ViewEncapsulation.None
} )

export class CreativeCustomLinksComponent {

    @Input() campaignTabAvailable: boolean;
    @Input() campaignId: number;
    @Input() creative: CreativeLinks;
    @Input() creativeType: number;

    isLoading: boolean = false;
    siteId: number;
    isCustomCreativeAvailable: boolean;
    showSubIds: boolean = false;

    newCustomCreative: CustomCreative = new CustomCreative();
    originalCreatives: ItemGroup[] = [];
    selectedOriginalCreative: ItemGroup = new ItemGroup( "", undefined );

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

    constructor(
        private creativeService: CreativeService,
        private googleChartsService: GoogleChartsService,
        private siteService: SiteService
    ) { }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.setDefaultCreativeValue();

        if ( !this.isCustomCreativeAvailable ) {
            this.creativeService.listOriginalCreatives( this.siteId, this.campaignId ).subscribe( ( originalCreatives: OriginalCreativeDetails[] ) => {
                this.originalCreatives = originalCreatives.map( originalCreative => new ItemGroup( originalCreative.name, originalCreative.landingUrl ) );
                if ( this.newCustomCreative.isQuickLink ) {
                    this.selectedOriginalCreative = this.originalCreatives[0];
                }
            } );
        }
        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap( ( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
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
    } else {
        this.groupedCustomCreatives = this.createGroup( 3 );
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
                this.newCustomCreative = new CustomCreative();
                this.setGroupedCustomCreatives();
            }
            this.showSubIds = false;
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

private generateSubIdAdditional(): void {
    this.utms = this.initAdditionalSubId( ADDITIONAL_SUB_ID.UTMS );
    this.targets = this.initAdditionalSubId( ADDITIONAL_SUB_ID.TARGETS );
    this.opts = this.initAdditionalSubId( ADDITIONAL_SUB_ID.OPTS );
}

setDefaultCreativeValue(){
    switch ( this.creativeType ) {
        case creativeType.quickLink:
            this.newCustomCreative.landingUrl=this.creative.landingUrl;
            break;
        case creativeType.text:
            this.newCustomCreative.landingUrl=this.creative.landingUrl;
            this.newCustomCreative.anchorText=this.creative.title;
            break;
        default:
            break;
    }
}

}
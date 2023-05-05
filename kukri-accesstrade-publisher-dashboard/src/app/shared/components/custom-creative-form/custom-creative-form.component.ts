import {
    Component,
    Input,
    Output,
    EventEmitter,
    OnInit
} from '@angular/core';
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
import {
    ADDITIONAL_SUB_ID,
    INPUT_MAX_URL,
    MAX_URL_LENGTH_ERROR_MESSAGE,
    TAB_VALUE,
    apiParamValueSeparator,
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit
} from '../../constants';
import { CreativeService, SiteService } from '../../services';
import { OriginalCreativeDetails } from '../../models/campaigns/creatives/original-creative-details.model';
import { CampaignAcceptLinkRule } from '../../models/campaigns/creatives/campaign-accept-link-rule.model';

@Component( {
    selector: 'custom-creative-form',
    templateUrl: './custom-creative-form.component.html',
    styleUrls: ['./custom-creative-form.component.scss']
} )

export class CustomCreativeFormComponent implements OnInit {
    @Input() isCustomCreativeAvailable: boolean = false;
    @Input() isMultipleCustomCreative: boolean = false;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();
    @Input() campaignId: number;
    @Output() onGenerate = new EventEmitter<CustomCreative>();
    isUtmSubIdTabValid: boolean = true;
    isTargetSubIdTabValid: boolean = true;
    isOptSubIdTabValid: boolean = true;
    isCustomSubIdTabValid: boolean = true;
    isSubIdTabValid: boolean = false;
    isVisibleAcceptedUrlFormat = false;
    selectedIndex: number = 0;
    subIdTabSelected: number = 0;
    subIds: SubId[] = [];
    utms: AdditionalSubId[] = [];
    targets: AdditionalSubId[] = [];
    opts: AdditionalSubId[] = [];
    umtsTabLabel = ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL;
    targetTabLabel = ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL;
    optTabLabel = ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL;
    customTabLabel = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
    selectedOriginalCreative: Item = new ItemGroup( "", undefined );
    acceptedUrls: AcceptedUrls;
    acceptedLandingUrlsPattern: string;
    acceptedImageUrlsPattern: string;
    landingUrls: AcceptedUrl[]=[];
    landingUrlsPlaceHolder : string = '';
    imageUrlsPlaceHolder : string = '';
    originalCreatives: ItemGroup[] = [];
    showOptions: boolean = false;
    campaignsForSelector: ItemGroup[];
    selectedCampaign: Item = null;
    urls: string ='';
    siteId: number;
    invalidLandingUrls: AcceptedUrl[]=[];
    alertAcceptedUrlFormat: boolean = false;
    isNotAcceptedlandingUrlsFormat: boolean;
    campaignAcceptLinkRules: CampaignAcceptLinkRule[];
    maxLengthErrorMessage: string = ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE;
    characterErrorMessage: string = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;
    maximumUrlsErrorMessage: string = MAX_URL_LENGTH_ERROR_MESSAGE;
    constructor(private siteService: SiteService, private creativeService: CreativeService) { }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        if (!this.isCustomCreativeAvailable && !this.isMultipleCustomCreative) {
            this.creativeService.listOriginalCreatives(this.siteId, this.campaignId).subscribe((originalCreatives: OriginalCreativeDetails[]) => {
                this.originalCreatives = originalCreatives.map(originalCreative => new ItemGroup(originalCreative.name, originalCreative.landingUrl));
                if(this.newCustomCreative.isQuickLink){
                    this.selectedOriginalCreative = this.originalCreatives[0];
                } else {
                    const selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;
                    if ( selectedOriginalCreative ) {
                        this.selectedOriginalCreative = selectedOriginalCreative;
                    }
                }
            });
        }

        if (this.isMultipleCustomCreative) {
            this.campaignsForSelector = [new ItemGroup('2836-Linh Create Camp', 2836, null, false), new ItemGroup('246-campaign invalid', 246, null, false)];
            this.campaignAcceptLinkRules = [new CampaignAcceptLinkRule(2836, '2836-Linh Create Camp', 'LANDING_AND_IMAGE_URL', ['http://landing.page.com/','http://facebook.com/'])]
        }

        if (!this.isMultipleCustomCreative) {
            this.getCustomCreativeAcceptedUrls();
        }

        this.siteService.listSubIds(this.siteId).subscribe((subIdGroup: SubIdGroup) => {
            for (let i: number = 0; i < siteSubIdLimit; i++) {
                if (subIdGroup.subIds[i]) {
                    this.subIds.push(subIdGroup.subIds[i]);
                } else {
                    this.subIds.push(new SubId());
                }
            }
            this.setDefaultLabelCustomSubIds();
        });
        this.generateSubIdAdditional();
    }

    landingUrlsChanged() {
        if(!this.validatorMaximumUrls()){
            const landingUrls = this.textSeparator(this.urls);
            const campaignAcceptLinkRule = this.campaignAcceptLinkRules[0];
            this.newCustomCreative.landingUrls = landingUrls;
            this.invalidLandingUrls  = landingUrls.filter( url =>  !campaignAcceptLinkRule.shouldStartWithDomain[0].startsWith(url)).map(item => new AcceptedUrl(item));
            this.selectedCampaign = new Item (campaignAcceptLinkRule.campaignName, campaignAcceptLinkRule.campaignId);
            this.landingUrls = campaignAcceptLinkRule.shouldStartWithDomain.map(item => new AcceptedUrl(item));
            if(campaignAcceptLinkRule.ruleType === 'LANDING_AND_IMAGE_URL'){
                this.acceptedUrls = new AcceptedUrls();
                this.acceptedUrls.imageUrls = campaignAcceptLinkRule.shouldStartWithDomain.map(item => new AcceptedUrl(item));
            }
            if( this.invalidLandingUrls.length > 0 && this.selectedCampaign){
                this.alertAcceptedUrlFormat = true;
                this.isNotAcceptedlandingUrlsFormat = false;
            }else if(!this.selectedCampaign && landingUrls.length > 0){
                this.isNotAcceptedlandingUrlsFormat = true;
                this.alertAcceptedUrlFormat = false;
            }else if(landingUrls.length == 0){
                this.isNotAcceptedlandingUrlsFormat = false;
                this.alertAcceptedUrlFormat = false;
            }
        }
    }

    setDefaultLabelCustomSubIds(): void {
        this.subIds.forEach( ( item, index ) => {
            item.label = 'Custom Sub ID ' + ++index;
        } );
    }
    private generateSubIdAdditional(): void {
        this.utms = this.initAdditionalSubId( ADDITIONAL_SUB_ID.UTMS );
        this.targets = this.initAdditionalSubId( ADDITIONAL_SUB_ID.TARGETS );
        this.opts = this.initAdditionalSubId( ADDITIONAL_SUB_ID.OPTS );
    }

    initAdditionalSubId( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.map( item => new AdditionalSubId( item.label, item.placeHolder ) );
    }

    changeTab() {
        this.validateUtmSubIds();
        this.validateTargetSubIds();
        this.validateOptSubIds();
        this.validateCustomSubIds();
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

    validatorAllAdditionalSubIdsBy( additionalSubIds: AdditionalSubId[] ): boolean {
        for ( let subId of additionalSubIds ) {
            if ( this.validatorCharacterOfSubId( subId.value ) || this.validatorMaxLengthOfSubId( subId.value ) ) {
                return false;
            }
        }
        return true;
    }

    validatorAllCustomSubId(): boolean {
        for ( let subId of this.subIds ) {
            if ( ( !subId.name && subId.value ) || this.hasDuplicates( subId.name ) || this.validatorCharacterOfSubId( subId.name ) || this.validatorMaxLengthOfSubId( subId.name ) || subId.name && !subId.value || this.validatorCharacterOfSubId( subId.value ) || this.validatorMaxLengthOfSubId( subId.value ) ) {
                return false;
            }
        }
        return true;
    }

    validatorMaxLengthOfSubId( text: string ): boolean {
        return text && text.length > ADDITIONAL_SUB_ID.INPUT_MAX_LENGTH;;
    }

    validatorCharacterOfSubId( text: string ): boolean {
        return !ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_REGEX.test( text );
    }

    hasDuplicates( name: string ) {
        return name !== "" && this.subIds.filter( subId => subId.name === name ).length > 1;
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

    generate() {
        this.setOriginalCreative();
        this.newCustomCreative.subIds = [];
        this.setAdditionalSubIdsItem( this.utms );
        this.setAdditionalSubIdsItem( this.targets );
        this.setAdditionalSubIdsItem( this.opts );
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( this.subIds[i] && this.subIds[i].name && this.subIds[i].value ) {
                this.newCustomCreative.subIds.push( new Item( this.subIds[i].name, this.subIds[i].value ) );
            }
        }
        this.onGenerate.emit(this.newCustomCreative);
        this.showOptions = false;
        this.newCustomCreative = new CustomCreative();
        this.urls = '';
        this.selectedCampaign = null;
    }

    setOriginalCreative() {
        if ( !this.isCustomCreativeAvailable  && !this.isMultipleCustomCreative) {
            if ( this.selectedOriginalCreative ) {
                this.newCustomCreative.landingUrl = this.selectedOriginalCreative.value.toString();
            }
        }
    }

    onOriginalCreativeChanged( selectedOriginalCreative ) {
        this.selectedOriginalCreative = selectedOriginalCreative;
    }

    setAdditionalSubIdsItem( additionalSubIds: AdditionalSubId[] ) {
        additionalSubIds.filter( subId => subId.value ).forEach( subId => {
            this.newCustomCreative.subIds.push( new Item( subId.label, subId.value ) );
        } );
    }

    openAcceptedUrlFormat(urls: AcceptedUrl[]) {
        this.isVisibleAcceptedUrlFormat = true;
        this.landingUrls = urls
    }

    closeAcceptedUrlFormat() {
        this.isVisibleAcceptedUrlFormat = false;
    }

    onCampaignChanged( selectedCampaign: Item ): void {
        if ( selectedCampaign ) {
            this.selectedCampaign = selectedCampaign;
            this.newCustomCreative.campaignName = selectedCampaign.name;
            this.newCustomCreative.campaignId = Number( selectedCampaign.value );
            this.campaignId = Number( selectedCampaign.value );
            this.getCustomCreativeAcceptedUrls();
        } else {
            this.selectedCampaign = null;
            this.newCustomCreative.campaignName = null;
            this.newCustomCreative.campaignId = null;
            this.showOptions = false;
            this.alertAcceptedUrlFormat = false;
        }
    }

    showHideOptions() {
        if ((!this.showOptions && this.selectedCampaign && this.isMultipleCustomCreative) || (!this.showOptions && !this.isMultipleCustomCreative)) {
            this.showOptions = !this.showOptions
        } else if (this.showOptions) {
            this.showOptions = !this.showOptions
        }
    }

    getCustomCreativeAcceptedUrls() {
        this.creativeService.getCustomCreativeAcceptedUrls(this.siteId, this.campaignId).subscribe((acceptedUrls: AcceptedUrls) => {
            this.acceptedUrls = acceptedUrls;
            const acceptedLandingUrlsPatterns: string[] = [];
            const acceptedImageUrlsPatterns: string[] = [];
            this.acceptedUrls.landingUrls.forEach(item => acceptedLandingUrlsPatterns.push(item.validationValue));
            this.acceptedUrls.imageUrls.forEach(item => acceptedImageUrlsPatterns.push(item.validationValue));
            this.landingUrlsPlaceHolder = this.acceptedUrls.landingUrls.map(item => item.displayValue).join(', ');
            this.imageUrlsPlaceHolder = this.acceptedUrls.imageUrls.map(item => item.displayValue).join(', ');
            this.acceptedLandingUrlsPattern = acceptedLandingUrlsPatterns.join('|');
            this.acceptedImageUrlsPattern = acceptedImageUrlsPatterns.join('|');
            if (!this.acceptedLandingUrlsPattern.trim()) {
                this.acceptedLandingUrlsPattern = defaultAcceptedLandingUrlsPattern;
            }
            if (!this.acceptedImageUrlsPattern.trim()) {
                this.acceptedImageUrlsPattern = defaultAcceptedLandingUrlsPattern;
            }
        },
        error => {
        });
    }

    openFormatIsNotAcceptedUrl() {
        this.isVisibleAcceptedUrlFormat = true;
    }

    validFields(inValidCreativeName: any, invalidLandingUrl: any, invalidImageUrl: any): boolean {
        if (this.isUtmSubIdTabValid && this.isTargetSubIdTabValid && this.isOptSubIdTabValid && this.isCustomSubIdTabValid && !inValidCreativeName) {
            if (this.isMultipleCustomCreative && !this.isNotAcceptedlandingUrlsFormat && !this.alertAcceptedUrlFormat && !invalidImageUrl) {
                return true;
            } else if (this.isCustomCreativeAvailable && !invalidLandingUrl && !invalidImageUrl) {
                return true;
            } else if (!this.isCustomCreativeAvailable && !this.isMultipleCustomCreative && this.selectedOriginalCreative) {
                return true;
            }
        }
        return false;
    }

    validatorMaximumUrls(): boolean {
        const urls = this.textSeparator(this.urls);
        return urls.length > INPUT_MAX_URL;
    }

    textSeparator(text: string): string[]{
        return text.replace(/\n/gi, apiParamValueSeparator).split(apiParamValueSeparator).filter(item => item).map(item => item.trim());
    }
}
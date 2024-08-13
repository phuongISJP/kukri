import { Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { AcceptedUrl, AcceptedUrls, AdditionalSubId,
    CustomCreative, CustomCreativeData, CustomCreativeLinksSearchCondition,
    Item, ItemGroup, SubId, SubIdGroup } from '../../models';
import { ADDITIONAL_SUB_ID, commaSeparator, defaultAcceptedLandingUrlsPattern, defaultPeriodForMonthlyReport,
    INPUT_MAX_URL, MAX_SUB_IDS_MESSAGE, MAX_URL_LENGTH_ERROR_MESSAGE, siteOptSubIdLimit,
    siteSubIdLimit, TAB_VALUE, } from '../../constants';
import {CreativeService, GoogleChartsService, MomentService, SiteService} from '../../services';
import {OriginalCreativeDetails} from '../../models/campaigns/creatives/original-creative-details.model';
import {CampaignAcceptLinkRule} from '../../models/campaigns/creatives/campaign-accept-link-rule.model';
import {
    IMAGE_URL_NOT_ACCEPTED_FORMATS,
    LANDING_AND_IMAGE_URL,
    NO_CAMPAIGNS_FOUND,
    PARAMETER_ALREADY_EXISTS,
    URL_IS_NOT_CORRECT,
    URL_NOT_ACCEPTED_FORMATS,
    VALUE_IS_REQUIRED,
    TOTAL_SUB_ID_TABS
} from '../../constants/custom-creative/custom-creative';
import {Subscription} from 'rxjs/Subscription';
import * as moment from 'moment';
import { NgForm } from '@angular/forms';

@Component( {
    selector: 'custom-creative-form',
    templateUrl: './custom-creative-form.component.html',
    styleUrls: ['./custom-creative-form.component.scss']
} )

export class CustomCreativeFormComponent implements OnInit, OnDestroy {

    @ViewChild('customSubIdName', {static: false}) customSubIdName: ElementRef;
    @ViewChild('customSubIdValue', {static: false}) customSubIdValue: ElementRef;
    @ViewChild('optionSubIdInput', {static: false}) optionSubIdInput: ElementRef;
    @ViewChild('customCreativeForm', {static: false}) customCreativeForm: NgForm;
    @Input() isCustomCreativeAvailable = false;
    @Input() isMultipleCustomCreative = false;
    @Input() newCustomCreative: CustomCreative = new CustomCreative();
    @Input() campaignId: number;
    @Output() onGenerate = new EventEmitter<CustomCreative>();
    @Output() campaignIdChange = new EventEmitter<number>();
    isUtmSubIdTabValid = true;
    isTargetSubIdTabValid = true;
    isOptSubIdTabValid = true;
    isCustomSubIdTabValid = true;
    isVisibleAcceptedUrlFormat = false;
    subIdTabSelected = 0;
    subIds: SubId[] = [];
    defaultSubIds: SubId[] = [];
    utms: AdditionalSubId[] = [];
    targets: AdditionalSubId[] = [];
    opts: AdditionalSubId[] = [];
    umtsTabLabel = ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL;
    targetTabLabel = ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL;
    optTabLabel = ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL;
    customTabLabel = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
    selectedOriginalCreative: Item = new ItemGroup( '', undefined );
    acceptedUrls: AcceptedUrls;
    acceptedLandingUrlsPattern: string;
    acceptedImageUrlsPattern: string;
    landingUrls: AcceptedUrl[] = [];
    landingUrlsPlaceHolder = '';
    landingUrlsPlaceHolderSeparateLine = '';
    imageUrlsPlaceHolder = '';
    originalCreatives: ItemGroup[] = [];
    showOptions = false;
    campaignsForSelector: ItemGroup[];
    selectedCampaign: Item = null;
    urls = '';
    siteId: number;
    invalidLandingUrls: AcceptedUrl[] = [];
    alertAcceptedUrlFormat = false;
    isNotAcceptedLandingUrlsFormat: boolean;
    campaignAcceptLinkRules: CampaignAcceptLinkRule[];
    maxLengthErrorMessage: string = ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE;
    characterErrorMessage: string = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;
    maximumUrlsErrorMessage: string = MAX_URL_LENGTH_ERROR_MESSAGE;
    isDomainRule: boolean;
    isLoading = false;
    customCreativeSubscription: Subscription;
    conditions: CustomCreativeLinksSearchCondition;
    isMobileView = false;
    advancedErrorMessage: string;
    protected readonly MAX_SUB_IDS_MESSAGE = MAX_SUB_IDS_MESSAGE;
    protected readonly siteOptSubIdLimit = siteOptSubIdLimit;
    protected readonly siteSubIdLimit = siteSubIdLimit;
    protected readonly footerHeight = 154;
    protected readonly URL_NOT_ACCEPTED_FORMATS = URL_NOT_ACCEPTED_FORMATS;
    protected readonly URL_IS_NOT_CORRECT = URL_IS_NOT_CORRECT;
    protected readonly PARAMETER_ALREADY_EXISTS = PARAMETER_ALREADY_EXISTS;
    protected readonly VALUE_IS_REQUIRED = VALUE_IS_REQUIRED;
    protected readonly NO_CAMPAIGNS_FOUND = NO_CAMPAIGNS_FOUND;
    protected readonly IMAGE_URL_NOT_ACCEPTED_FORMATS = IMAGE_URL_NOT_ACCEPTED_FORMATS;

    constructor(
        private siteService: SiteService,
        private creativeService: CreativeService,
        private googleChartsService: GoogleChartsService,
        private momentService: MomentService,
    ) {
    }
    ngOnInit() {
        this.initConditions();
        this.isMobileView = this.googleChartsService.isSmartPhoneWidth();
        this.siteId = this.siteService.getCurrentSiteId();
        if ( this.siteId && this.isMultipleCustomCreative ) {
            this.getCustomCreativeEnabledCampaigns( this.siteId );
        }
        if ( !this.isCustomCreativeAvailable && !this.isMultipleCustomCreative ) {
            this.creativeService.listOriginalCreatives( this.siteId, this.campaignId )
                .subscribe( ( originalCreatives: OriginalCreativeDetails[] ) => {
                    this.originalCreatives = originalCreatives
                        .map( originalCreative => new ItemGroup( originalCreative.name, originalCreative.landingUrl ) );
                    if ( this.newCustomCreative.isQuickLink ) {
                        this.selectedOriginalCreative = this.originalCreatives[0];
                    } else {
                        const selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;
                        if ( selectedOriginalCreative ) {
                            this.selectedOriginalCreative = selectedOriginalCreative;
                        }
                    }
                } );
        }

        if ( !this.isMultipleCustomCreative ) {
            this.getCustomCreativeAcceptedUrls();
        }

        this.siteService.listSubIds( this.siteId ).subscribe( ( subIdGroup: SubIdGroup ) => {
            this.defaultSubIds = subIdGroup.subIds;
            this.setDefaultSubIds();
        } );
        this.generateSubIdAdditional();
    }

    initConditions() {
        const page = 1;
        const limit = 15;
        let fromDate: string = this.momentService.getDateDaysBefore( defaultPeriodForMonthlyReport );
        fromDate = moment( fromDate + ' 00:00:00' ).format( 'YYYY-MM-DDTHH:mm:ss[Z]' );
        let toDate: string = this.momentService.getDateToday();
        toDate = moment( toDate + ' 23:59:59' ).format( 'YYYY-MM-DDTHH:mm:ss[Z]' );
        this.conditions = new CustomCreativeLinksSearchCondition( page, limit, fromDate, toDate );
    }

    ngOnDestroy() {
        if ( this.customCreativeSubscription ) {
            this.customCreativeSubscription.unsubscribe();
        }
    }

    getCustomCreativeEnabledCampaigns( siteId: number ) {
        this.creativeService.getCustomCreativeEnabledCampaigns( siteId ).subscribe( ( res: any ) => {
            if ( res && res.length > 0 ) {
                this.campaignsForSelector = res.map( c => new ItemGroup( c.campaignName, c.campaignId ) );
                this.campaignAcceptLinkRules =
                    res.map( c => new CampaignAcceptLinkRule(
                        c.campaignId,
                        c.campaignName,
                        c.ruleType,
                        c.shouldStartWithDomain
                    ) );
            } else {
                this.campaignsForSelector = [];
                this.campaignAcceptLinkRules = [];
            }
        } );
    }

    landingUrlsChanged() {
        if ( this.validatorMaximumUrls() ) {
            return;
        }
        const landingUrls = this.textSeparator( this.urls ).filter( ( item, index, self ) => self.indexOf( item ) === index );
        if ( landingUrls && landingUrls.length > 0 && this.campaignAcceptLinkRules && this.campaignAcceptLinkRules.length > 0 ) {
            this.newCustomCreative.landingUrls = landingUrls;
            const selectedCampaign = this.selectedCampaign ? this.campaignAcceptLinkRules
                .find( item => item.campaignId === this.selectedCampaign.value ) : this.campaignAcceptLinkRules
                .find( item => this.validateUrl( landingUrls[0], item.shouldStartWithDomain ) );
            if ( selectedCampaign ) {
                this.campaignId = selectedCampaign.campaignId;
                if ( !this.selectedCampaign ) { this.campaignIdChange.emit( this.campaignId ); }
                const shouldStartWithDomains = selectedCampaign.shouldStartWithDomain;
                this.selectedCampaign = new Item( selectedCampaign.campaignName, selectedCampaign.campaignId );
                this.landingUrls = selectedCampaign.shouldStartWithDomain.map( item => new AcceptedUrl( item ) );
                this.invalidLandingUrls = landingUrls.filter( item =>
                    !this.validateUrl( item, shouldStartWithDomains ) )
                    .map( item => new AcceptedUrl( item ) );
                this.acceptedUrls = new AcceptedUrls();
                this.acceptedUrls.landingUrls = selectedCampaign.shouldStartWithDomain.map( item => new AcceptedUrl( item ) );
                if ( selectedCampaign.ruleType === LANDING_AND_IMAGE_URL ) {
                    this.acceptedUrls.imageUrls = selectedCampaign.shouldStartWithDomain.map( item => new AcceptedUrl( item ) );
                    const acceptedImageUrlsPatterns: string[] = [];
                    selectedCampaign.shouldStartWithDomain.forEach( item => acceptedImageUrlsPatterns.push( this.createRegexByDomain( item ) ) );
                    this.acceptedImageUrlsPattern = acceptedImageUrlsPatterns.join( '|' );
                }
            }
            this.alertAcceptedUrlFormat = !!(this.invalidLandingUrls.length > 0 && this.selectedCampaign);
            this.isNotAcceptedLandingUrlsFormat = !this.selectedCampaign && landingUrls.length > 0;
        } else {
            this.landingUrls = [];
            this.invalidLandingUrls = [];
            this.isNotAcceptedLandingUrlsFormat = false;
            this.alertAcceptedUrlFormat = false;
        }
    }

    private generateSubIdAdditional(): void {
        this.utms = this.initAdditionalSubId( ADDITIONAL_SUB_ID.UTMS );
        this.targets = this.initAdditionalSubId( ADDITIONAL_SUB_ID.TARGETS );
    }

    initAdditionalSubId( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.map( item => new AdditionalSubId( item.label, item.uiLabel,  item.placeHolder ) );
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
        this.advancedErrorMessage = this.isTargetSubIdTabValid ? '' : this.MAX_SUB_IDS_MESSAGE;
    }

    validateOptSubIds() {
        this.isOptSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.opts );
        this.advancedErrorMessage = this.isOptSubIdTabValid ? '' : this.MAX_SUB_IDS_MESSAGE;
    }

    validateCustomSubIds() {
        this.isCustomSubIdTabValid = this.validatorAllCustomSubId();
    }

    validatorAllAdditionalSubIdsBy( additionalSubIds: AdditionalSubId[] ): boolean {
        for ( const subId of additionalSubIds ) {
            if ( this.validatorCharacterOfSubId( subId.value ) || this.validatorMaxLengthOfSubId( subId.value ) ) {
                return false;
            }
        }
        return true;
    }

    validatorAllCustomSubId(): boolean {
        for ( const subId of this.subIds ) {
            if (
                (!subId.name && subId.value)
                || this.hasDuplicates( subId.name )
                || this.validatorCharacterOfSubId( subId.name )
                || this.validatorMaxLengthOfSubId( subId.name )
                || subId.name && !subId.value
                || this.validatorCharacterOfSubId( subId.value )
                || this.validatorMaxLengthOfSubId( subId.value )
            ) {
                return false;
            }
        }
        return true;
    }

    validatorMaxLengthOfSubId( text: string ): boolean {
        return text && text.length > ADDITIONAL_SUB_ID.INPUT_MAX_LENGTH;
    }

    validatorCharacterOfSubId( text: string ): boolean {
        return !ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_REGEX.test( text );
    }

    hasDuplicates( name: string ) {
        return name !== undefined && name !== '' && this.subIds.filter( subId => subId.name === name ).length > 1;
    }

    isSelectedSubIdTabEmpty() {
        switch ( this.subIdTabSelected ) {
            case TAB_VALUE.UTM_TAB:
                return this.isAdditionalSubIdsEmpty( this.utms );
            case TAB_VALUE.TARGET_TAB:
                return this.isAdditionalSubIdsEmpty( this.targets );
            case TAB_VALUE.OTP_TAB:
                return this.opts.length === 0;
            case TAB_VALUE.CUSTOM_Tab:
                return this.subIds.length === 0;
            default:
                return false;
        }
    }

    isAdditionalSubIdsEmpty( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.every( subId => subId.value.length === 0 );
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
                this.opts = [];
                this.isOptSubIdTabValid = true;
                break;
            case 3:
                this.subIds = [];
                this.setDefaultSubIds();
                this.isCustomSubIdTabValid = true;
                break;
            default:
                break;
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
                    this.isLoading = false;
                    this.creativeService.currentPageCustomCreatives.next( response );
                },
                () => {
                    this.isLoading = false;
                } );
    }

    generate() {
        this.setOriginalCreative();
        this.newCustomCreative.subIds = [];
        this.setAdditionalSubIdsItem(this.utms);
        this.setAdditionalSubIdsItem(this.targets);
        this.setAdditionalSubIdsItem(this.opts);
        for (let i = 0; i < siteSubIdLimit; i++) {
            if (this.subIds[i] && this.subIds[i].name && this.subIds[i].value) {
                this.newCustomCreative.subIds.push(new SubId(this.subIds[i].name, this.subIds[i].value, this.subIds[i].name));
            }
        }
        this.newCustomCreative.campaignId = this.selectedCampaign ? Number(this.selectedCampaign.value) : null;
        this.newCustomCreative.campaignName = this.selectedCampaign ? this.selectedCampaign.name : null;
        const urls = this.newCustomCreative.landingUrls;
        this.newCustomCreative.landingUrls = [...new Set(urls)].filter(url => url);
        this.onGenerate.emit(this.newCustomCreative);
        this.showOptions = false;
        this.newCustomCreative = new CustomCreative();
        this.urls = '';
        this.clearAllSubIds();
        this.subIdTabSelected = 0;
        this.landingUrlsChanged();
        this.enableScrollingForBody();
    }

    setOriginalCreative() {
        if ( !this.isCustomCreativeAvailable && !this.isMultipleCustomCreative ) {
            if ( this.selectedOriginalCreative && this.selectedOriginalCreative.value ) {
                this.newCustomCreative.landingUrl = this.selectedOriginalCreative.value.toString();
            }
        }
    }

    onOriginalCreativeChanged( selectedOriginalCreative ) {
        this.selectedOriginalCreative = selectedOriginalCreative;
    }

    setAdditionalSubIdsItem( additionalSubIds: AdditionalSubId[] ) {
        additionalSubIds.filter( subId => subId.value ).forEach( subId => {
            this.newCustomCreative.subIds.push( new SubId( subId.label, subId.value, subId.label ) );
        } );
    }

    onCampaignChanged( selectedCampaign: Item ): void {
        if ( selectedCampaign ) {
            this.selectedCampaign = selectedCampaign;
            this.newCustomCreative.campaignName = selectedCampaign.name;
            this.newCustomCreative.campaignId = Number( selectedCampaign.value );
            this.campaignId = Number( selectedCampaign.value );
            this.getCustomCreativeAcceptedUrls();
            this.landingUrlsChanged();
            this.campaignIdChange.emit( this.campaignId );
        } else {
            this.selectedCampaign = null;
            this.campaignId = null;
            this.newCustomCreative.campaignName = null;
            this.newCustomCreative.campaignId = null;
            this.showOptions = false;
            this.isLoading = false;
            this.alertAcceptedUrlFormat = false;
            this.landingUrlsPlaceHolder = '';
            this.landingUrlsPlaceHolderSeparateLine = '';
            this.acceptedUrls = null;
            this.campaignIdChange.emit( this.campaignId );
        }
    }

    showHideOptions() {
        const modalBody = document.getElementById('creative-form-content');
        const isMobile = this.googleChartsService.isSmartPhoneWidth();
        this.showOptions = !this.showOptions;

        if (isMobile && modalBody) {
            modalBody.style.height = (window.innerHeight - this.footerHeight) + 'px';
        }

        if (this.showOptions) {
            this.disableScrollingForBody();
        } else {
            this.enableScrollingForBody();
        }
    }

    cancelAdvancedOptions() {
        this.showOptions = false;
        this.enableScrollingForBody();
        this.clearAllSubIds();
        this.newCustomCreative.anchorText = '';
        this.enableScrollingForBody();
    }

    getCustomCreativeAcceptedUrls() {
        this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId )
            .subscribe( ( acceptedUrls: AcceptedUrls ) => {
                    this.acceptedUrls = acceptedUrls;
                    const acceptedLandingUrlsPatterns: string[] = [];
                    const acceptedImageUrlsPatterns: string[] = [];
                    this.acceptedUrls.landingUrls.forEach( item => acceptedLandingUrlsPatterns.push( item.validationValue ) );
                    this.acceptedUrls.imageUrls.forEach( item => acceptedImageUrlsPatterns.push( item.validationValue ) );
                    this.landingUrlsPlaceHolder = this.acceptedUrls.landingUrls.map( item => item.displayValue ).join( ', ' );
                    this.landingUrlsPlaceHolderSeparateLine = this.acceptedUrls.landingUrls.map( item => item.displayValue ).join( '\n' );
                    this.imageUrlsPlaceHolder = this.acceptedUrls.imageUrls.map( item => item.displayValue ).join( ', ' );
                    this.acceptedLandingUrlsPattern = acceptedLandingUrlsPatterns.join( '|' );
                    this.acceptedImageUrlsPattern = acceptedImageUrlsPatterns.join( '|' );
                    if ( !this.acceptedLandingUrlsPattern.trim() ) {
                        this.acceptedLandingUrlsPattern = defaultAcceptedLandingUrlsPattern;
                    }
                    if ( !this.acceptedImageUrlsPattern.trim() ) {
                        this.acceptedImageUrlsPattern = defaultAcceptedLandingUrlsPattern;
                    }
                });
    }

    validFields( inValidCreativeName: any, invalidLandingUrl: any, invalidImageUrl: any ): boolean {
        if ( this.isUtmSubIdTabValid
            && this.isTargetSubIdTabValid
            && this.isOptSubIdTabValid
            && this.isCustomSubIdTabValid
            && !inValidCreativeName
        ) {
            if ( this.isMultipleCustomCreative
                && !this.isNotAcceptedLandingUrlsFormat
                && !this.alertAcceptedUrlFormat
                && !invalidImageUrl
                && this.selectedCampaign
                && this.urls
            ) {
                return true;
            } else if ( this.isCustomCreativeAvailable
                && !invalidLandingUrl
                && !invalidImageUrl
            ) {
                return true;
            } else if ( !this.isCustomCreativeAvailable
                && !this.isMultipleCustomCreative
                && this.selectedOriginalCreative
            ) {
                return true;
            }
        }
        return false;
    }

    validatorMaximumUrls(): boolean {
        const urls = this.textSeparator( this.urls );
        return urls.length > INPUT_MAX_URL;
    }

    textSeparator( text: string ): string[] {
        return text.replace( /\n/gi, commaSeparator )
            .split( commaSeparator )
            .filter( item => item )
            .map( item => item.trim() );
    }

    validateUrl( url, domains ) {
        return domains.some( ( domain ) => {
            if ( domain.includes( '*' ) ) {
                if ( url.includes( '*' ) ) {
                    return false;
                }
                const regex = new RegExp( `^${this.createRegexByDomain(domain)}` );
                return regex.test( url );
            } else {
                return url.startsWith( domain );
            }
        } );
    }

    private createRegexByDomain( domain: string ): string {
        return domain.replace( /\./g, '\\.' ).replace( /\*/g, '.*' );
    }

    pushOptAdditionSubId(value: string) {
        if (this.opts.length < siteOptSubIdLimit) {
            const index = this.opts.length;
            this.opts.push(new AdditionalSubId( `opt_${index + 1}`, '', ''));
            this.opts[index].value = value;
            this.optionSubIdInput.nativeElement.value = '';
            this.isOptSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.opts );
        }
    }

    popOptAdditionSubId(i: number) {
        if (this.opts.length > 0) {
           this.opts.splice(i, 1);
           this.opts.forEach((item, index) => {
                this.opts[index] = {...item};
                this.opts[index].label = `opt_${index + 1}`;
           });
        }
        this.isOptSubIdTabValid = this.validatorAllAdditionalSubIdsBy( this.opts );
    }

    pushCustomSubId(name: string, value: string) {
        if (this.subIds.length < siteSubIdLimit) {
            this.subIds.push(new SubId(name, value, name));
            this.customSubIdValue.nativeElement.value = '';
            this.customSubIdName.nativeElement.value = '';
            this.isCustomSubIdTabValid = this.validatorAllCustomSubId();
        }
    }
    popCustomSubId(i: number) {
        if (this.subIds.length > 0) {
            this.subIds.splice(i, 1);
            this.subIds.forEach((item, index) => {
                this.subIds[index] = {...item};
            });
        }
        this.isCustomSubIdTabValid = this.validatorAllCustomSubId();
    }

    private disableScrollingForBody() {
        document.body.classList.add('no-scroll');
    }

    private enableScrollingForBody() {
        document.body.classList.remove('no-scroll');
    }

    private clearAllSubIds() {
        [...Array( TOTAL_SUB_ID_TABS ).keys()].forEach( index => this.cleanUpSubIdFields( index ) );
        this.customSubIdValue.nativeElement.value = '';
        this.customSubIdName.nativeElement.value = '';
        this.optionSubIdInput.nativeElement.value = '';
        if ( this.defaultSubIds.length > 0 ) {
            this.defaultSubIds.forEach( ( item, index ) => {
                this.subIds.push( new SubId( item.name, item.value, item.name ) );
                this.subIds[index].isDefault = true;
                this.subIds = this.subIds.filter( ( subId, idx, self ) => self.findIndex( t => t.name === subId.name ) === idx );
            } );
        }
    }

    private setDefaultSubIds() {
        if ( this.defaultSubIds.length > 0 ) {
            this.defaultSubIds.forEach( ( item, index ) => {
                this.subIds.push( new SubId( item.name, item.value, item.name ) );
                this.subIds[index].isDefault = true;
                this.subIds = this.subIds.filter( ( subId, idx, self ) => self.findIndex( t => t.name === subId.name ) === idx );
            } );
        }
    }
}

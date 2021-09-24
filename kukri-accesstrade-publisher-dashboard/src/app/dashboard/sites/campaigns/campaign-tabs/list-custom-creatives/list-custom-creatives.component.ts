import { Component, ViewEncapsulation } from '@angular/core';
import { CreativeService, LocalizationService, SiteService } from '../../../../../shared/services';
import {
    AcceptedUrls,
    CustomCreative,
    SubId,
    SubIdGroup,
    CreativeLinks,
    AdditionalSubId,
    SubIdErrorMessage,
    Item,
    ItemGroup
} from '../../../../../shared/models';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit,
    ADDITIONAL_SUB_ID

} from '../../../../../shared/constants';
import { OriginalCreativeDetails } from 'src/app/shared/models/campaigns/creatives/original-creative-details.model';
@Component( {
    templateUrl: 'list-custom-creatives.component.html',
    styleUrls: ['list-custom-creatives.component.css'],
    encapsulation: ViewEncapsulation.None
} )

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    isAlertWarningSwitch: boolean;
    hasInvalidSubId = false;
    campaignId: number;
    siteId: number;
    isCustomCreativeAvailable: boolean;
    newCustomCreative: CustomCreative = new CustomCreative();
    selectedCustomCreative: CustomCreative = new CustomCreative();
    originalCreatives: ItemGroup[] = [];
    selectedOriginalCreative: Item;
    copiedLink: string;
    customCreatives: CustomCreative[] = [];
    subIdTabSelected: number = 0;
    subIds: SubId[] = [];
    acceptedUrls: AcceptedUrls;
    acceptedLandingUrlsPattern: string;
    acceptedImageUrlsPattern: string;
    utms : AdditionalSubId[] = [];
    targets : AdditionalSubId[] = [];
    opts : AdditionalSubId[] = [];
    showErrorMessage: boolean = false;
    enableClearSubIdButton: boolean = false;
    umtsTabLabel = ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL;
    targetTabLabel = ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL;
    optTabLabel = ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL;
    customTabLabel = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
    selectedIndex: number = 0;
    maxLegthErrorMessage: string = ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE;
    characterErrorMessage: string = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;
    errorMessages = new Set<SubIdErrorMessage>();

    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    isCjAffiliateCampaign: boolean;
    isDuplicateExist: boolean;

    constructor( private creativeService: CreativeService, private siteService: SiteService, protected localizationService: LocalizationService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.isCreativeLinksDisplay = false;
        this.creativeLinks = new CreativeLinks();
        this.siteId = this.siteService.getCurrentSiteId();

        if (!this.isCustomCreativeAvailable) {
            this.creativeService.listOriginalCreatives(this.siteId, this.campaignId).subscribe((originalCreatives: OriginalCreativeDetails[]) => {
                this.originalCreatives = originalCreatives.map(originalCreative => new ItemGroup(originalCreative.name, originalCreative.landingUrl));
                if(this.newCustomCreative.isQuickLink){
                    this.selectedOriginalCreative = this.originalCreatives[0];
                } else {
                    this.selectedOriginalCreative = this.newCustomCreative.selectedOriginalCreative;
                }
            });
        }

        this.creativeService.listCustomCreatives( this.siteId, this.campaignId )
            .flatMap( ( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                return this.creativeService.getCustomCreativeAcceptedUrls( this.siteId, this.campaignId );
            } ).flatMap( ( acceptedUrls: AcceptedUrls ) => {

            this.acceptedUrls = acceptedUrls;

            let acceptedLandingUrlsPatterns: string[] = [];
            let acceptedImageUrlsPatterns: string[] = [];
            for ( let i: number = 0; i < this.acceptedUrls.landingUrls.length; i++ ) {
                acceptedLandingUrlsPatterns.push( this.acceptedUrls.landingUrls[ i ].validationValue );
            }

            for ( let i: number = 0; i < this.acceptedUrls.imageUrls.length; i++ ) {
                acceptedImageUrlsPatterns.push( this.acceptedUrls.imageUrls[ i ].validationValue );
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
        } )
            .subscribe( ( subIdGroup: SubIdGroup ) => {
                    for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                        if ( subIdGroup.subIds[ i ] ) {
                            this.subIds.push( subIdGroup.subIds[ i ] );
                        } else {
                            this.subIds.push( new SubId() );
                        }
                    }
                    this.setDefaultLabelCustomSubIds();
                    this.isLoading = false;
                },
                error => {
                    this.showFailedAlert();
                    this.isLoading = false;
                } );
        this.generateSubIdAdditional();
    }

    setDefaultLabelCustomSubIds(): void{
        this.subIds.forEach((item, index) => {
            item.label = 'Custom Sub ID ' + ++index;
        });
    }

    ngDoCheck() {
        this.validateSubIds();
    }

    showCreativeLinks( customCreative: CustomCreative ) {
        this.selectedCustomCreative = customCreative;
        this.showCreativeLinksModal();
    }

    generateByOriginalCreative( creativeNameValidation: boolean ) {
        this.generate(null, creativeNameValidation, null);
    }

    generate( landingUrlValidation: boolean, creativeNameValidation: boolean, imageUrlValidation: boolean ) {
        if( !this.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation ) ){
            this.isLoading = true;
            this.newCustomCreative.subIds = [];
            this.setAdditionalSubIdsItem( this.utms );
            this.setAdditionalSubIdsItem( this.targets );
            this.setAdditionalSubIdsItem( this.opts );
            this.isDuplicateExist = false;
            for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                if ( this.subIds[i] && this.subIds[i].name && this.subIds[i].value ) {
                    this.newCustomCreative.subIds.push( new Item( this.subIds[i].name, this.subIds[i].value ) );
                    this.isDuplicateExist = this.hasDuplicates( this.subIds[i].name, i );
                    if ( this.isDuplicateExist ) {
                        break;
                    }
                }
            }

            if ( !this.isDuplicateExist ) {
                this.creativeService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative )
                    .flatMap(( response: { isStatusOk: boolean, data: CustomCreative }) => {
                        this.selectedCustomCreative = response.data;
                        this.showCreativeLinksModal();
                        return this.creativeService.listCustomCreatives( this.siteId, this.campaignId );
                    }).subscribe(( customCreatives: CustomCreative[] ) => {
                        this.customCreatives = customCreatives;
                        this.isLoading = false;
                        this.showWarningAlert();
                    },
                    error => {
                        this.showFailedAlert();
                        this.isLoading = false;
                    });
            } else {
                this.isLoading = false;
            }
        }
    }

    validateSubIds(): void {
        for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
            if ( !this.subIds[ i ] ) {
                continue;
            }

            if ( !this.subIds[ i ].name && this.subIds[ i ].value
                || this.subIds[ i ].name && !this.subIds[ i ].value ) {
                this.hasInvalidSubId = true;
                return;
            }
        }

        this.hasInvalidSubId = false;
    }

    changeTab(): void {
        if(this.subIdTabSelected === 0) {
            this.enableClearSubIdButton = false;
        } else {
            this.enableClearSubIdButton = true;
        }
    }

    cleanUpSubIdFields(): void {
        switch (this.subIdTabSelected) {
            case 1:
                this.utms = this.initAdditionalSubId(ADDITIONAL_SUB_ID.UTMS);
                break;
            case 2:
                this.targets = this.initAdditionalSubId(ADDITIONAL_SUB_ID.TARGETS);
                break;
            case 3:
                this.opts = this.initAdditionalSubId(ADDITIONAL_SUB_ID.OPTS);
                break;
            case 4:
                this.subIds = this.subIds.map(item => new SubId());
                this.setDefaultLabelCustomSubIds();
                break;
            default:
                break;
        }
    }

    initAdditionalSubId( additionalSubIds: AdditionalSubId[] ) {
        return additionalSubIds.map(item => new AdditionalSubId(item.label, item.placeHolder));
    }

    addSubIdErrorMessage(tabName: string, label: string, message: string) {
        return this.errorMessages.add(new SubIdErrorMessage( tabName, label, message ));
    }

    addCreativeMessage( creativeValidation: any, labelName: string ): void {
        const labelNameLocalization = this.localizeTextBy( labelName );
        if ( creativeValidation ) {
            if ( creativeValidation.required ) {
                const requiredErrorMessage = this.localizeTextBy( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE );
                this.addSubIdErrorMessage( labelNameLocalization, '', requiredErrorMessage );
            } else if ( creativeValidation.url ) {
                const urlNotCorrectErrorMessage = this.localizeTextBy( ADDITIONAL_SUB_ID.URL_NOT_CORRECT_ERROR_MESSAGE );
                this.addSubIdErrorMessage( labelNameLocalization, '', urlNotCorrectErrorMessage );
            } else if ( !creativeValidation.url && creativeValidation.pattern ) {
                const urlNotAcceptedFormatsErrorMessage = this.localizeTextBy( ADDITIONAL_SUB_ID.URL_NOT_ACCEPTED_FORMATS_ERROR_MESSAGE );
                this.addSubIdErrorMessage( labelNameLocalization, '', urlNotAcceptedFormatsErrorMessage );
            }
        }
    }

    addAdditionalSubIdsMessage( additionalSubIds: AdditionalSubId[], tabName: string ): void {
        for ( let subId of additionalSubIds ) {
            const messages = this.getErrorMessageBy(subId.value);
            if ( messages.length != 0 ) {
                messages.map(message => this.addSubIdErrorMessage( tabName, subId.label, message ));
            }
        }
    }

    addCustomSubIdsMessage( ) {
        let index = 0;
        for (let subId of this.subIds) {
            const tabName = ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_LABEL;
            const fieldLabel = subId.label;
            if (!subId.name && subId.value) {
                this.addSubIdErrorMessage( tabName, fieldLabel, `name: ${this.localizeTextBy('Name is required')}` );
            }
            const messageName = this.getErrorMessageBy(subId.name);
            if (messageName.length != 0) {
                this.addSubIdErrorMessage( tabName, fieldLabel, `name: ${messageName}` );
            }
            if (subId.name && !subId.value) {
                this.addSubIdErrorMessage( tabName, fieldLabel, `value: ${this.localizeTextBy('Value is required')}`  );
            }
            const messageValue = this.getErrorMessageBy(subId.value);
            if (messageValue.length != 0) {
                this.addSubIdErrorMessage( tabName, fieldLabel, `value: ${messageValue}` );
            }
            if (this.hasDuplicates(subId.name, index)) {
                this.addSubIdErrorMessage(tabName, fieldLabel, `name: ${this.localizeTextBy('Parameter already exists')}`);
            }
            index++;
        }
    }

    validatorAllFieldSubIdTabs(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any) {
        this.errorMessages = new Set();
        this.validateOriginalCreative();
        this.addCreativeMessage(landingUrlValidation, ADDITIONAL_SUB_ID.LANDING_URL);
        this.addCreativeMessage(creativeNameValidation, ADDITIONAL_SUB_ID.CREATIVE_NAME);
        this.addCreativeMessage(imageUrlValidation, ADDITIONAL_SUB_ID.IMG_URL);
        this.addAdditionalSubIdsMessage(this.utms, ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL)
        this.addAdditionalSubIdsMessage(this.targets, ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL)
        this.addAdditionalSubIdsMessage(this.opts, ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL)
        this.addCustomSubIdsMessage();
    }

    validateOriginalCreative() {
        if (!this.isCustomCreativeAvailable) {
            if (this.selectedOriginalCreative) {
                this.newCustomCreative.landingUrl = this.selectedOriginalCreative.value.toString();
            } else {
                const labelNameLocalization = this.localizeTextBy( ADDITIONAL_SUB_ID.ORIGINAL_CREATIVE );
                const requiredErrorMessage = this.localizeTextBy( ADDITIONAL_SUB_ID.REQUIRED_ERROR_MESSAGE );
                this.addSubIdErrorMessage( labelNameLocalization, '', requiredErrorMessage );
            }
        }
    }

    getErrorMessageBy(text: string): string[] {
        let errorMessages: string[] = [];
        if (this.validatorCharacterOfSubId(text)) {
            errorMessages.push(this.localizeTextBy(ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE));
        } if (this.validatorMaxlengthOfSubId(text)) {
            errorMessages.push(this.localizeTextBy(ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE));
        }
        return errorMessages;
    }

    validatorMaxlengthOfSubId(text: string): boolean {
        return  text && text.length > ADDITIONAL_SUB_ID.INPUT_MAX_LENGTH;
    }

    validatorCharacterOfSubId(text: string): boolean {
        return !ADDITIONAL_SUB_ID.CUSTOM_SUB_ID_REGEX.test(text);
    }

    validate(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any): boolean {
        this.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);
        return this.errorMessages.size > 0;
    }

    localizeTextBy(text: string): string {
        return this.localizationService.localize(text);
    }

    setAdditionalSubIdsItem( additionalSubIds: AdditionalSubId[] ) {
        additionalSubIds.filter(subId => subId.value).forEach(subId => {
            this.newCustomCreative.subIds.push(new Item(subId.label, subId.value));
        } );
    }

    onOriginalCreativeChanged(selectedOriginalCreative) {
        this.selectedOriginalCreative = selectedOriginalCreative;
    }

    hasDuplicates( name: string, index: number ) {
        let names = this.subIds.map( subId => subId.name );
        this.isDuplicateExist = name !== "" && names.indexOf( name ) !== index;
        return this.isDuplicateExist;
     }

    private showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showWarningAlert() {
        this.isAlertWarningSwitch = !this.isAlertWarningSwitch;
    }

    private closeCreativeLinks() {
        this.isCreativeLinksDisplay = false;
    }

    private showCreativeLinksModal() {
        this.creativeLinks = new CreativeLinks();
        this.creativeLinks.title = this.selectedCustomCreative.name;
        this.creativeLinks.affiliateLink = this.selectedCustomCreative.affiliateLink;
        this.creativeLinks.imageLink = this.selectedCustomCreative.imageLink;
        this.creativeLinks.textLink = this.selectedCustomCreative.textLink;
        this.creativeLinks.trackingTemplate = this.selectedCustomCreative.trackingTemplate;
        this.creativeLinks.finalUrl = this.selectedCustomCreative.finalUrl;
        this.creativeLinks.isGoogleAdsUrlsVisible = this.selectedCustomCreative.isGoogleAdsUrlsVisible;
        this.isCreativeLinksDisplay = true;
        this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
    }

    private generateSubIdAdditional(): void {
        this.utms = this.initAdditionalSubId(ADDITIONAL_SUB_ID.UTMS);
        this.targets = this.initAdditionalSubId(ADDITIONAL_SUB_ID.TARGETS);
        this.opts = this.initAdditionalSubId(ADDITIONAL_SUB_ID.OPTS);
    }
}
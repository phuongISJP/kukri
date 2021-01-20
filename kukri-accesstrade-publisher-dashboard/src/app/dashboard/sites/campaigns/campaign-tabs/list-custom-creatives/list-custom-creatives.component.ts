import { Component } from '@angular/core';
import { CreativeService, LocalizationService, SiteService } from '../../../../../shared/services';
import {
    AcceptedUrls,
    CustomCreative,
    SubId,
    SubIdGroup,
    AdditionalSubId,
    SubIdErrorMessage
} from '../../../../../shared/models';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit,
    ADDITIONAL_SUB_ID
    
} from '../../../../../shared/constants';
@Component( {
    templateUrl: 'list-custom-creatives.component.html',
    styleUrls: ['list-custom-creatives.component.css']
} )

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    alertFailSwitch: boolean;
    alertWarningSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    isModalVisible: boolean = false;
    hasInvalidSubId = false;
    campaignId: number;
    siteId: number;
    newCustomCreative: CustomCreative = new CustomCreative();
    selectedCustomCreative: CustomCreative = new CustomCreative();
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
    errorMessageSubIds = new Set();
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
    
    constructor( private creativeService: CreativeService, private siteService: SiteService, protected localizationService: LocalizationService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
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

    showModal( customCreative: CustomCreative ) {
        this.selectedCustomCreative = customCreative;
        this.isModalVisible = true;
    }

    closeModal() {
        this.isModalVisible = false;
    }

    onCopy( isCopied: boolean, copiedLink: string ) {

        if ( isCopied ) {
            this.copiedLink = copiedLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }
    
    generate( landingUrlValidation: boolean, creativeNameValidation: boolean, imageUrlValidation: boolean ) {
        if( !this.validate( landingUrlValidation, creativeNameValidation, imageUrlValidation ) ){
            this.isLoading = true;
            this.isModalVisible = false;
            this.newCustomCreative.subIds = [];
            for ( let i: number = 0; i < siteSubIdLimit; i++ ) {
                if ( this.subIds[ i ] && this.subIds[ i ].name && this.subIds[ i ].value ) {
                    this.newCustomCreative.subIds.push( this.subIds[ i ] );
                }
            }
            this.creativeService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative )
                .flatMap( ( response: { isStatusOk: boolean, data: CustomCreative } ) => {
                    this.selectedCustomCreative = response.data;
                    if ( !response.isStatusOk ) {
                        this.showWarningAlert();
                    }
                    this.isModalVisible = true;
                    return this.creativeService.listCustomCreatives( this.siteId, this.campaignId );
                } ).subscribe( ( customCreatives: CustomCreative[] ) => {
                    this.customCreatives = customCreatives;
                    this.isLoading = false;
                },
                error => {
                    this.showFailedAlert();
                    this.isLoading = false;
                } );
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

    tabChanged(): void {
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
        return additionalSubIds.map(item => new AdditionalSubId(item.label, item.placeHolder, ADDITIONAL_SUB_ID.DEFAULT_VALUE));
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
            const message = this.getErrorMessageBy(subId.value);
            if ( message.length != 0 ) {
                this.addSubIdErrorMessage( tabName, subId.label, message );
            }
        }
    }

    addCustomSubIdsMessage( ) {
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
        }
    }

    validatorAllFieldSubIdTabs(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any): Set<SubIdErrorMessage> {
        this.errorMessages = new Set();
        this.addCreativeMessage(landingUrlValidation, ADDITIONAL_SUB_ID.LANDING_URL);
        this.addCreativeMessage(creativeNameValidation, ADDITIONAL_SUB_ID.CREATIVE_NAME);
        this.addCreativeMessage(imageUrlValidation, ADDITIONAL_SUB_ID.IMG_URL);
        this.addAdditionalSubIdsMessage(this.utms, ADDITIONAL_SUB_ID.UTM_SUB_ID_LABEL)
        this.addAdditionalSubIdsMessage(this.targets, ADDITIONAL_SUB_ID.TARGET_SUB_ID_LABEL)
        this.addAdditionalSubIdsMessage(this.opts, ADDITIONAL_SUB_ID.OPT_SUB_ID_LABEL)
        this.addCustomSubIdsMessage();
        return this.errorMessages;
    }

    getErrorMessageBy(text: string): string {
        if (this.validatorCharacterOfSubId(text)) {
            return this.localizeTextBy(ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE);
        } else if (this.validatorMaxlengthOfSubId(text)) {
            return this.localizeTextBy(ADDITIONAL_SUB_ID.MAX_LENGTH_ERROR_MESSAGE);
        }
        return '';
    }

    validatorMaxlengthOfSubId(text: string): boolean {
        return text.length > 64;
    }

    validatorCharacterOfSubId(text: string): boolean {
        return !/^[a-zA-Z 0-9\_\+\-]*$/.test(text);
    }

    validate(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any): boolean {
        this.errorMessageSubIds = this.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);
        if (this.errorMessageSubIds.size > 0) {
            this.showErrorMessage = true;
            return true;
        }
        this.showErrorMessage = false;
        return false;
    }

    localizeTextBy(text: string): string {
        return this.localizationService.localize(text);
    }

    private showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    private showCopiedSuccessAlert() {
        switch ( this.copiedLink ) {
            case this.selectedCustomCreative.affiliateLink:
                this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
                break;
            case this.selectedCustomCreative.textLink:
                this.alertTextLinkCopiedSuccessSwitch = !this.alertTextLinkCopiedSuccessSwitch;
                break;
            case this.selectedCustomCreative.imageLink:
                this.alertBannerCopiedSuccessSwitch = !this.alertBannerCopiedSuccessSwitch;
                break;
            default:
                break;
        }
    }

    private showCopiedFailedAlert() {
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }

    private showWarningAlert() {
        this.alertWarningSwitch = !this.alertWarningSwitch;
    }

    private generateSubIdAdditional(): void {
        this.utms = this.initAdditionalSubId(ADDITIONAL_SUB_ID.UTMS);
        this.targets = this.initAdditionalSubId(ADDITIONAL_SUB_ID.TARGETS);
        this.opts = this.initAdditionalSubId(ADDITIONAL_SUB_ID.OPTS);
    }
}
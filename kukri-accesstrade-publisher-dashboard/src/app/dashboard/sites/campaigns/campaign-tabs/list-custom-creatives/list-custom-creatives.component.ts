import { Component } from '@angular/core';
import {MatTabChangeEvent} from '@angular/material';
import { CreativeService, LocalizationService, SiteService } from '../../../../../shared/services';
import {
    AcceptedUrls,
    CustomCreative,
    SubId,
    SubIdGroup
} from '../../../../../shared/models';
import {
    defaultAcceptedLandingUrlsPattern,
    siteSubIdLimit
    
} from '../../../../../shared/constants';
import {
    utms,
    targets,
    opts,
    defaultValue,
    UTM_SUB_ID_LABEL,
    TARGET_SUB_ID_LABEL,
    OPT_SUB_ID_LABEL,
    CUSTOM_SUB_ID_LABEL,
    CUSTOM_SUB_ID_REGEX
} from './../../../../../shared/constants/sub-id-additional';
import { SubIdAdditional } from './../../../../../shared/models/campaigns/creatives/sub-id-additional.model';
import { map } from 'rxjs/operators';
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
    utms : SubIdAdditional[] = [];
    targets : SubIdAdditional[] = [];
    opts : SubIdAdditional[] = [];
    errorMessageSubIds = new Set();
    errorMessageSummary: boolean = false;
    maxLegthErrorMessage: string = 'Length should be less than 64 chars';
    characterErrorMessage: string = 'Only A~Z, a~z, 0~9, +, -, _ are allowed';
    landingUrl: string = 'Landing URL';
    creativeName: string = 'Creative Name';
    imgUrl: string = 'Image URL';
    requiredErrorMessage: string = 'Required';
    urlNotCorrectErrorMessage: string = 'URL is not correct';
    urlNotAcceptedFormatsErrorMessage: string = 'URL is not in accepted URL formats';
    enableClearSubIdButton: boolean = false;

    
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
        if( !this.validateErrorMessage( landingUrlValidation, creativeNameValidation, imageUrlValidation ) ){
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

    generateSubIdAdditional(): void {
        this.utms = utms.map(item => new SubIdAdditional(item.label, item.placeHolder, defaultValue));
        this.targets = targets.map(item => new SubIdAdditional(item.label, item.placeHolder, defaultValue));
        this.opts = opts.map(item => new SubIdAdditional(item.label, defaultValue, defaultValue));
    }

    
    tabChanged(tabChangeEvent: MatTabChangeEvent): void {
        this.subIdTabSelected = tabChangeEvent.index;
        if(tabChangeEvent.index === 0) {
            this.enableClearSubIdButton = false;
        } else {
            this.enableClearSubIdButton = true;
        }
    }

    cleanUpSubIdFields(): void {
        switch (this.subIdTabSelected) {
            case 0:
                this.utms = utms.map(item => new SubIdAdditional(item.label, item.placeHolder, defaultValue));
                break;
            case 1:
                this.utms = utms.map(item => new SubIdAdditional(item.label, item.placeHolder, defaultValue));
                break;
            case 2:
                this.targets = targets.map(item => new SubIdAdditional(item.label, item.placeHolder, defaultValue));
                break;
            case 3:
                this.opts = opts.map(item => new SubIdAdditional(item.label, defaultValue, defaultValue));
                break;
            case 4:
                this.subIds = this.subIds.map(item => new SubId());
                this.setDefaultLabelCustomSubIds();
                break;
            default:
                break;
        }
    }

    validatorAllFieldSubIdTabs(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any): void {
        let tabName = '';
        let fieldLabel = '';
        let validationMessage = '';
        let validationMessageForValue = '';
        let message = '';
        let requiredErrorMessage = this.localizeTextBy(this.requiredErrorMessage);
        let urlNotCorrectErrorMessage = this.localizeTextBy(this.urlNotCorrectErrorMessage);
        let urlNotAcceptedFormatsErrorMessage = this.localizeTextBy(this.urlNotAcceptedFormatsErrorMessage);
        if (landingUrlValidation) {
            if (landingUrlValidation.required) {
                message = `${this.localizeTextBy(this.landingUrl)} > ${requiredErrorMessage}`;
                this.errorMessageSubIds.add(message);
            } else if (landingUrlValidation.url) {
                message = `${this.localizeTextBy(this.landingUrl)} > ${urlNotCorrectErrorMessage}`;
                this.errorMessageSubIds.add(message);
            } else if (!landingUrlValidation.url && landingUrlValidation.pattern) {
                message = `${this.localizeTextBy(this.landingUrl)} > ${urlNotAcceptedFormatsErrorMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        if(creativeNameValidation) {
            if (creativeNameValidation.required) {
                message = `${this.localizeTextBy(this.creativeName)} > ${requiredErrorMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        if (imageUrlValidation) {
            if (imageUrlValidation.required) {
                message = `${this.localizeTextBy(this.imgUrl)} > ${requiredErrorMessage}`;
                this.errorMessageSubIds.add(message);
            } else if (imageUrlValidation.url) {
                message = `${this.localizeTextBy(this.imgUrl)} > ${urlNotCorrectErrorMessage}`;
                this.errorMessageSubIds.add(message);
            } else if (!imageUrlValidation.url && imageUrlValidation.pattern) {
                message = `${this.localizeTextBy(this.imgUrl)} > ${urlNotAcceptedFormatsErrorMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        for (let utm of this.utms) {
            tabName = UTM_SUB_ID_LABEL;
            fieldLabel = utm.label;
            validationMessage = this.validatorFieldOfSubId(utm.value);
            if (validationMessage.length != 0) {
                message = `${tabName} > ${fieldLabel}: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        for (let target of this.targets) {
            tabName = TARGET_SUB_ID_LABEL;
            fieldLabel = target.label;
            validationMessage = this.validatorFieldOfSubId(target.value);
            if (validationMessage.length != 0) {
                message = `${tabName} > ${fieldLabel}: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        for (let opt of this.opts) {
            tabName = OPT_SUB_ID_LABEL;
            fieldLabel = opt.label;
            validationMessage = this.validatorFieldOfSubId(opt.value);
            if (validationMessage.length != 0) {
                message = `${tabName} > ${fieldLabel}: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
        }
        for (let subId of this.subIds) {
            tabName = CUSTOM_SUB_ID_LABEL;
            fieldLabel = subId.label;
            
            if (subId.name && !subId.value) {
                validationMessage = this.localizeTextBy('Value is required');
                message = `${tabName} > ${fieldLabel} > value: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
            if (!subId.name && subId.value) {
                validationMessage = this.localizeTextBy('Name is required');
                message = `${tabName} > ${fieldLabel} > name: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
            validationMessage = this.validatorFieldOfSubId(subId.name);
            validationMessageForValue = this.validatorFieldOfSubId(subId.value);
            if (validationMessage.length != 0) {
                message = `${tabName} > ${fieldLabel} > name: ${validationMessage}`;
                this.errorMessageSubIds.add(message);
            }
            if (validationMessageForValue.length != 0) {
                message = `${tabName} > ${fieldLabel} > value: ${validationMessageForValue}`;
                this.errorMessageSubIds.add(message);
            }
        }
    }

    validatorFieldOfSubId(value: string): string {
        if (this.validatorCharacterOfSubId(value)) {
            return this.localizeTextBy(this.characterErrorMessage)
        } else if (this.validatorMaxlengthOfSubId(value)) {
            return this.localizeTextBy(this.maxLegthErrorMessage);
        }
        return '';
    }

    validatorMaxlengthOfSubId(value: string): boolean {
        return value.length > 64;
    }

    validatorCharacterOfSubId(text: string): boolean {
        return !CUSTOM_SUB_ID_REGEX.test(text);
    }

    validateErrorMessage(landingUrlValidation: any, creativeNameValidation: any, imageUrlValidation: any): boolean {
        this.errorMessageSubIds = new Set();
        this.validatorAllFieldSubIdTabs(landingUrlValidation, creativeNameValidation, imageUrlValidation);
        if (this.errorMessageSubIds.size > 0) {
            this.errorMessageSummary = true;
            return true;
        }
        this.errorMessageSummary = false;
        return false;
    }

    localizeTextBy(text: string): string {
        return this.localizationService.localize(text);
    }
}
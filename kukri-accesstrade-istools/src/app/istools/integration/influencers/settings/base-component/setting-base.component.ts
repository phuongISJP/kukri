import { Response } from "@angular/http";
import { ActivatedRoute, Router } from "@angular/router";
import { forkJoin } from 'rxjs';
import { childSpecificEditorClassName, editorCoreCSSFileUrl, editorSnowThemeCSSFileUrl, maxCampaignDescriptionByteSize, parentSpecificEditorClassNames, SanitizeHtmlPipe } from "src/app/shared";
import {
    EmailTemplateFormat, Permissions,
    states,
    statusValues
} from "../../../../../shared/constants";
import { PopupConfiguration, SettingsDetails } from "../../../../../shared/models/";
import {
    CampaignService, ExternalFileReaderService,
    PermissionService,
    ProductFeedSynchronizationService
} from "../../../../../shared/services/";

export class SettingBaseComponent {
    campaignId: number;
    campaignName: string;
    errorMessage: string = '';
    doesCampaignExist: boolean = true;
    isLoading: boolean = false;
    isNew: boolean = false;
    isCampaignPermissibleToEdit = false;
    settingDetails: SettingsDetails = new SettingsDetails('', statusValues.disable, '', '', EmailTemplateFormat.richText, '');
    states = states;
    campaignDescription: string = '';
    format: string = EmailTemplateFormat.richText;
    emailTemplateFormat = EmailTemplateFormat;
    valueHolder: string =  '';
    confirmationPopupAllowed: boolean;
    sanitizedHtml: any;
    campaignDescriptionRequired: boolean;
    formatChangePopupConfiguration: PopupConfiguration = new PopupConfiguration();
    maxCampaignDescriptionByteSize: number = maxCampaignDescriptionByteSize;
    invalidMaxLengthCampaignDescription: boolean;
    previewIframeHeight: number = 0;
    previewIframeHeightShouldBe: number = 300;

    constructor( protected route: ActivatedRoute, protected campaignService: CampaignService,
        protected permissionService: PermissionService, protected router: Router,
        protected productFeedSynchronizationService: ProductFeedSynchronizationService,
        protected sanitizeHtmlPipe: SanitizeHtmlPipe, protected externalFileReaderService: ExternalFileReaderService ) {
        this.permissionService.hasPermission( Permissions.merchantCampaignEdit ).subscribe(
            hasPermission => {
                this.isCampaignPermissibleToEdit = hasPermission;
            }
        );
        this.initializeFormatChangePopupConfiguration();
    }

    ngDoCheck() {
        this.sanitizedHtml = this.sanitizeHtmlPipe.transform( this.campaignDescription );
        this.valueHolder = this.format == this.emailTemplateFormat.richText ? this.format : '';
        this.validateCampaignDescriptionLength();
        this.setIframeHeight();
    }

    setIframeHeight() {
        if ( this.campaignDescription && this.campaignDescription.trim().length > 0 ) {
            this.previewIframeHeight = this.previewIframeHeightShouldBe;
        } else {
            this.previewIframeHeight = 0;
        }
    }

    validateCampaignDescriptionLength() {
        this.invalidMaxLengthCampaignDescription = this.campaignDescription && this.campaignDescription.length > this.maxCampaignDescriptionByteSize;
    }

    getCampaignDescriptionInnerText(): string {
        return document.querySelector( '.ql-editor' ) ? document.querySelector( '.ql-editor' ).textContent : '';
    }

    loadCampaignParameter() {
        this.route.params.subscribe(
            parameter => {
                this.resetAll();
                this.campaignId = parameter.campaignId;
            }
        );
    }

    loadSettings( campaignId: number ) {
        this.campaignService.getInfluencersIntegrationSetting( campaignId ).subscribe(
            ( settingsDetails: SettingsDetails ) => {
                this.campaignName = settingsDetails.campaignName;
                this.settingDetails = settingsDetails;
                this.campaignDescription = this.stripEditorElement( this.settingDetails.campaignDescription )
                const styleSource: string = this.stripCssByQuillEditor( this.campaignDescription );
                this.sanitizedHtml = this.sanitizeHtmlPipe.transform( this.combineCssAndHtml( styleSource ) );
                if ( this.settingDetails.brandName == undefined ) {
                    this.settingDetails.brandName = '';
                }
                if ( this.settingDetails.callToActionButtonName == undefined ) {
                    this.settingDetails.callToActionButtonName = '';
                }
                if ( this.settingDetails.format != undefined ) {
                    this.format = this.settingDetails.format;
                }
            },
            error => {
                this.handleError( error );
            } );
    }

    stripCssByQuillEditor( html: string ): string {
        const htmlElement: Document = new DOMParser().parseFromString( html, 'text/html' );
        let quillEditorClassElement: HTMLCollectionOf<Element> = htmlElement.getElementsByClassName( parentSpecificEditorClassNames );
        let styleSource: string = '';
        if ( quillEditorClassElement.length > 0 ) {
            const styleElements = htmlElement.getElementsByTagName( 'style' );
            styleSource = Array.from( styleElements ).map( node => node.innerHTML ).join( "" );
        }

        return styleSource;
    }

    combineCssAndHtml( styleSource: string ) {
        if ( styleSource ) {
            return `<style>${styleSource}</style>
            <div class="${parentSpecificEditorClassNames}" style="border-width: 0">
              <div class="${childSpecificEditorClassName}">${this.campaignDescription}</div>
            </div>`;
        } else {
            return this.campaignDescription;
        }
    }

    stripEditorElement( html: string ): string {
        const htmlElement = new DOMParser().parseFromString( html, 'text/html' );
        const specificElement: HTMLCollection = htmlElement.getElementsByClassName( childSpecificEditorClassName );
        return specificElement.item( 0 ) ? specificElement.item( 0 ).innerHTML : html;
    };

    moveToDetailPage() {
        this.router.navigate( ['../../detail', this.campaignId], { relativeTo: this.route });
    }

    wrapBodyByRichTextEditorElement( coreStyle: string, snowThemesStyle: string, html: string ): string {
        return `<html>
            <head>
                <meta charset="utf-8">
                <style>${coreStyle}</style>
                <style>${snowThemesStyle}</style>
            </head>
            <body>
                <div class="${parentSpecificEditorClassNames}" style="border-width: 0">
                  <div class="${childSpecificEditorClassName}">${html}</div>
                </div>
            </body>
        </html>`;
    }

    submitForRichText() {
        forkJoin( [ this.externalFileReaderService.read( editorCoreCSSFileUrl ), this.externalFileReaderService.read( editorSnowThemeCSSFileUrl ) ] )
            .subscribe(
                ( responseData: any[] ) => {
                    const coreStyle = responseData[ 0 ];
                    const snowThemesStyle = responseData[ 1 ];
                    this.submit( this.wrapBodyByRichTextEditorElement( coreStyle, snowThemesStyle, (this.campaignDescription == undefined || this.campaignDescription == null) ? '' : this.campaignDescription ) );
                }, error => {
                    this.handleError( error, 'Failed to read external stylesheets.' );
                }
            );
    }

    updateSetting() {
        this.isLoading = true;
        if ( this.format == this.emailTemplateFormat.html ) {
            this.submit( this.campaignDescription );
        } else {
            this.submitForRichText();
        }
    }

    submit( campaignDescription: string ) {
        this.campaignService.updateInfluencersIntegrationSetting(
            this.campaignId,
            this.settingDetails.brandName,
            Number.parseInt( this.settingDetails.state ),
            this.settingDetails.callToActionButtonName, this.format, campaignDescription ).subscribe(
                () => {
                    this.isLoading = false;
                    this.moveToDetailPage();
                    this.synchronizeProductFeed();
                },
                error => {
                    this.handleError( error );
                } );
    }

    protected resetAll(): void {
        this.doesCampaignExist = true;
        this.errorMessage = '';
    }

    handleError( error: Response, errorMessage: string = "" ): void {
        let errorDetail : string = '';
        if ( error != null) {
            const errors : any = error;
            errorDetail = ' <br><br>' + errors.message;
        }
        this.errorMessage = `${errorMessage} Please try again.${errorDetail}`;
        this.isLoading = false;
    }

    synchronizeProductFeed() {
        this.productFeedSynchronizationService.synchronizeProductFeed( this.campaignId ).subscribe(
            () => {
            },
            error => {
                this.handleError( error );
            });
    }

    handleConfirmationToSwitchToRichText( isConfirmed: boolean ): void {
        this.confirmationPopupAllowed = false;
        if ( isConfirmed ) {
            this.valueHolder = this.emailTemplateFormat.richText;
            this.format = this.emailTemplateFormat.richText;
        } else {
            this.valueHolder = '';
            this.format = this.emailTemplateFormat.html;
        }
    }

    showFormatChangedConfirmationPopup(): void {
        this.confirmationPopupAllowed = true;
    }

    initializeFormatChangePopupConfiguration(): void {
        this.formatChangePopupConfiguration = new PopupConfiguration();
        this.formatChangePopupConfiguration.title = "Confirmation";
        this.formatChangePopupConfiguration.messageWithInnerHtml = `Part or all of the styles will be lost if the format is changed from "HTML" to "Rich Text". <p>Do you want to continue?</p>`;
        this.formatChangePopupConfiguration.actionConfirmationButtonName = "Yes";
        this.formatChangePopupConfiguration.actionCancellationButtonName = "No";
        this.formatChangePopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs w30-xs';
        this.formatChangePopupConfiguration.isActionConfirmationButtonLeft = false;
    }
}
import {Component, Input, ViewEncapsulation} from '@angular/core';
import { CustomCreative } from '../../models';
import { NgNavigatorShareService } from 'ng-navigator-share';

@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.css'],
    encapsulation: ViewEncapsulation.None
} )

export class CustomCreativeLinksComponent {
    isVisible: boolean = false;
    copiedLink: string;
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertTrackingTemplateCopiedSuccessSwitch: boolean;
    alertFinalUrlCopiedSuccessSwitch: boolean;
    isAlertWarningSwitch: boolean;
    isLoading: boolean = false;
    isGetAnAffiliateLinkPopupAllowed: boolean = false

    @Input() creativeBoxWidth: number = 0;
    @Input() isDisplayCreativeLinks: boolean;
    @Input() customCreative: CustomCreative;
    @Input() isNew: boolean = false;

    constructor(private ngNavigatorShareService: NgNavigatorShareService) { }

    ngOnInit() {
    }

    onCopy( isCopied: boolean, copiedLink: string ) {
        if ( isCopied ) {
            this.copiedLink = copiedLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }

    showCopiedSuccessAlert() {
        switch ( this.copiedLink ) {
            case this.customCreative.affiliateLink:
                this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
                break;
            case this.customCreative.textLink:
                this.alertTextLinkCopiedSuccessSwitch = !this.alertTextLinkCopiedSuccessSwitch;
                break;
            case this.customCreative.imageLink:
                this.alertBannerCopiedSuccessSwitch = !this.alertBannerCopiedSuccessSwitch;
                break;
            case this.customCreative.trackingTemplate:
                this.alertTrackingTemplateCopiedSuccessSwitch = !this.alertTrackingTemplateCopiedSuccessSwitch;
                break;
            case this.customCreative.finalUrl:
                this.alertFinalUrlCopiedSuccessSwitch = !this.alertFinalUrlCopiedSuccessSwitch;
                break;
            default:
                break;
        }
    }

    showCopiedFailedAlert() {
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }

    share( affiliateLink: string ) {
        this.ngNavigatorShareService.share( {
            title: '',
            url: affiliateLink,
            files: []
        } ).then(() => {
            return;
        } ).catch(( error ) => {
            console.log( 'Error occurs while sharing in: ' + error );
        } );
    }

}
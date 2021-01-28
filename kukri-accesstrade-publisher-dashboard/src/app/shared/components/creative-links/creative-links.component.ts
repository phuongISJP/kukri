import {Component, Input, EventEmitter, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CreativeLinks } from "../../models/campaigns/creatives/creative-links.model";

@Component( {
    selector: 'creative-links',
    templateUrl: './creative-links.component.html'
} )

export class CreativeLinksComponent {
    isVisible: boolean = false;
    copiedLink: string;
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertTrackingTemplateCopiedSuccessSwitch: boolean;
    alertFinalUrlCopiedSuccessSwitch: boolean;
    isAlertWarningSwitch: boolean;
    @Input() creativeLink: CreativeLinks;

    @Input( 'isVisible' )
    set setVisible( isVisible: boolean ) {
        this.isVisible = isVisible;
    };

    @Input( 'isAlertWarningSwitch' )
    set setAlertWarningSwitch( isAlertWarningSwitch: boolean ) {
        this.isAlertWarningSwitch = isAlertWarningSwitch;
    };

    @Output() closeCreativeLinks = new EventEmitter<boolean>();

    constructor( private translate: TranslateService ) {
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
            case this.creativeLink.affiliateLink:
                this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
                break;
            case this.creativeLink.textLink:
                this.alertTextLinkCopiedSuccessSwitch = !this.alertTextLinkCopiedSuccessSwitch;
                break;
            case this.creativeLink.imageLink:
                this.alertBannerCopiedSuccessSwitch = !this.alertBannerCopiedSuccessSwitch;
                break;
            case this.creativeLink.trackingTemplate:
                this.alertTrackingTemplateCopiedSuccessSwitch = !this.alertTrackingTemplateCopiedSuccessSwitch;
                break;
            case this.creativeLink.finalUrl:
                this.alertFinalUrlCopiedSuccessSwitch = !this.alertFinalUrlCopiedSuccessSwitch;
                break;
            default:
                break;
        }
    }
    
    showCopiedFailedAlert() {
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }

    closeModal() {
        this.closeCreativeLinks.emit( true );
    }
}
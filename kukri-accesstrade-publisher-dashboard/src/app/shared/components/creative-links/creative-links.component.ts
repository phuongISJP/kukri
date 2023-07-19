import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CustomCreative, SubId } from '../../models';

@Component( {
    selector: 'app-creative-links',
    templateUrl: './creative-links.component.html',
    styleUrls: ['./creative-links.component.css']
} )

export class CreativeLinksComponent {
    @Input() creativeBoxWidth: number = 0;
    @Input() customCreative: CustomCreative;
    @Input() isDisplayCreativeLinks: boolean;
    @Input() isNew: boolean = false;
    @Input() isAffiliateLink: boolean = false;
    @Input() subIds: SubId[];
    @Output() closePanel: EventEmitter<boolean> = new EventEmitter();
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertFinalUrlCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertTrackingTemplateCopiedSuccessSwitch: boolean;
    copiedLink: string;
    notice = 'Sub IDs will still work even they are hidden in affiliate link URL';

    constructor(
        private ngNavigatorShareService: NgNavigatorShareService,
        ) {
    }

    ngOnInit() {}
    onCopy( isCopied: boolean, affiliateLink: string ) {
        if ( isCopied ) {
            this.copiedLink = affiliateLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }

    onCopyAffiliateLink( $event ) {
        if ( $event.isCopied ) {
            this.copiedLink = $event.affiliateLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }

    showCopiedSuccessAlert() {
        const subIdsString = this.subIds.map( subId => {
            return subId.name + '=' + subId.value;
        } ).join( '&' );
        const currentLink = subIdsString && !this.isAffiliateLink ? this.customCreative.affiliateLink + '?' + subIdsString : this.customCreative.affiliateLink;
        if (currentLink.includes(this.copiedLink)) {
            this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
        }
        switch ( this.copiedLink ) {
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
        if ( this.ngNavigatorShareService.canShare() ) {
            this.ngNavigatorShareService.share( {
                title: '',
                url: affiliateLink,
                files: []
            } ).then( () => {
                return;
            } ).catch(( error ) => {
                console.log( 'Error occurs while sharing in: ' + error );
            });
        }
    }
    onClosePanel() {
        this.isDisplayCreativeLinks = !this.isDisplayCreativeLinks;
        this.closePanel.emit( this.isDisplayCreativeLinks );
    }
}

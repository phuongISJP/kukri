import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CustomCreative, SubId } from '../../models';

@Component( {
    selector: 'app-creative-links-popup',
    templateUrl: './creative-links-popup.component.html',
    styleUrls: ['./creative-links-popup.component.css']
} )

export class CreativeLinksPopupComponent implements  OnChanges {
    @Input() creativeBoxWidth: number = 0;
    @Input() customCreative: CustomCreative;
    @Input() isDisplayCreativeLinks: boolean;
    @Input() isVisibleCreativeLinks: boolean;
    @Input() isNew: boolean = false;
    @Input() isAffiliateLink: boolean = false;
    @Input() subIds: SubId[];
    @Output() closePanel: EventEmitter<boolean> = new EventEmitter();
    @Input( 'isVisibleCreativeLinks' )
    set setIsVisibleCreativeLinks( isVisibleCreativeLinks: boolean ) {
        this.isVisibleCreativeLinks = isVisibleCreativeLinks;
    };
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
    ngOnChanges(changes: SimpleChanges) {
        if ( changes.customCreative && changes.customCreative.currentValue ) {
            this.customCreative = changes.customCreative.currentValue;
        }
    }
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
                this.alertAffiliateCopiedSuccessSwitch = !this.alertAffiliateCopiedSuccessSwitch;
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
        this.isVisibleCreativeLinks = !this.isVisibleCreativeLinks;
        this.isDisplayCreativeLinks = !this.isDisplayCreativeLinks;
        this.closePanel.emit( this.isDisplayCreativeLinks );
    }

    onCloseSuccessAlert() {
        this.isNew = false;
    }
}

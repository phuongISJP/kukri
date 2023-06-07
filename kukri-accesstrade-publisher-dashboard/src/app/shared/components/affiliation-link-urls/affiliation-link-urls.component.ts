import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { QuickLink, TextLink } from '../../models';
@Component( {
    selector: "at-affiliation-link-urls",
    templateUrl: "affiliation-link-urls.component.html",
    styleUrls: ['./affiliation-link-urls.component.css']
} )

export class AffiliationLinkUrlsComponent {

    @Input() campaignName: string;
    @Input() campaignId: number;
    @Input() quickLink: QuickLink;
    @Input() textLinks: TextLink[];

    @Input( 'isVisibleAffiliationLinkUrls' )
    set setIsVisibleAffiliationLinkUrls( isVisibleAffiliationLinkUrls: boolean ) {
        this.isVisibleAffiliationLinkUrls = isVisibleAffiliationLinkUrls;
        this.alertCopiedSuccessSwitch= undefined;
        this.alertCopiedFailedSwitch= undefined;
    };

    @Output() closeAffiliationLikUrls = new EventEmitter<boolean>();

    isLoading: boolean = false;
    isFailed: boolean = false;
    copiedLink: string;
    alertCopiedFailedSwitch: boolean;
    alertCopiedSuccessSwitch: boolean;
    isVisibleAffiliationLinkUrls: boolean = false;
    notice = 'Sub IDs will still work even they are hidden in affiliate link URL';

    constructor(private ngNavigatorShareService: NgNavigatorShareService) {
    }

    onCopy( event: any ) {
        if ( event.isCopied ) {
            this.copiedLink = event.affiliateLink;
            this.showCopiedSuccessAlert();
        } else {
            this.showCopiedFailedAlert();
        }
    }

    confirmDialog() {
        this.closeAffiliationLikUrls.emit( );
    }

    showCopiedSuccessAlert() {
        this.alertCopiedSuccessSwitch = !this.alertCopiedSuccessSwitch;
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
}


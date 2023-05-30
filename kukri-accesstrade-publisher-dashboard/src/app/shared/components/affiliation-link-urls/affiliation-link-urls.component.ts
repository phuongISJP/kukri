import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { TextLink, QuickLink } from '../../models';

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
    toggleSubIdsVisibleText: string = 'Show Sub ID';

    constructor(private ngNavigatorShareService: NgNavigatorShareService) {
    }

    onCopy( isCopied: boolean, copiedLink: string ) {
        if ( isCopied ) {
            this.copiedLink = copiedLink;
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

    toggleSubIdsVisible(item: any) {
        console.log(item);
    }
}


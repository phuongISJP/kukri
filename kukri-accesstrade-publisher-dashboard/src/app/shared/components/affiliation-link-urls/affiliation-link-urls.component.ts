import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { QuickLink, SubId, SubIdGroup, TextLink } from '../../models';
import { AlertsService, LocalizationService, SiteService } from '../../services';
import { Router, UrlTree } from "@angular/router";
import { NoticeType } from "../../models/at-notice/at-nottice.model";

@Component( {
    selector: "at-affiliation-link-urls",
    templateUrl: 'affiliation-link-urls.component.html',
    styleUrls: ['./affiliation-link-urls.component.scss']
} )

export class AffiliationLinkUrlsComponent implements OnInit {
    @Input() campaignName: string;
    @Input() campaignId: number;
    @Input() quickLink: QuickLink;
    @Input() textLinks: TextLink[];
    @Input() siteId: number;

    @Input( 'isVisibleAffiliationLinkUrls' )
    set setIsVisibleAffiliationLinkUrls( isVisibleAffiliationLinkUrls: boolean ) {
        this.isVisibleAffiliationLinkUrls = isVisibleAffiliationLinkUrls;
        this.alertCopiedSuccessSwitch = undefined;
        this.alertCopiedFailedSwitch = undefined;
    };

    @Output() closeAffiliationLikUrls = new EventEmitter<boolean>();

    isLoading: boolean = false;
    isFailed: boolean = false;
    copiedLink: string;
    alertCopiedFailedSwitch: boolean;
    alertCopiedSuccessSwitch: boolean;
    isVisibleAffiliationLinkUrls: boolean = false;
    notice = 'Sub IDs will still work even they are hidden in affiliate link URL';
    subIds: SubId[];
    tabIndex = 1;

    constructor(
        private ngNavigatorShareService: NgNavigatorShareService,
        protected siteService: SiteService,
        private router: Router,
        private alertsService: AlertsService,
        private localizationService: LocalizationService
    ) {
    }

    ngOnInit() {
        this.siteId = this.siteService.getCurrentSiteId();
        this.siteService.listSubIds( this.siteId ).subscribe( ( subIdGroup: SubIdGroup ) => {
            this.subIds = subIdGroup.subIds;
        } );
    }

    @HostListener( 'document:click', ['$event'] )
    clickOutsidePopup( event ) {
        const element = document.getElementById( 'affiliateLinksModal' );
        if ( event.target !== element ) {
            return;
        } else {
            this.closeAffiliationLikUrls.emit();
        }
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
        this.closeAffiliationLikUrls.emit();
    }

    showCopiedSuccessAlert() {
        this.alertsService.showSuccess(this.localizationService.localize('Link copied'));
    }

    showCopiedFailedAlert() {
        this.alertsService.showError(this.localizationService.localize('Failed to copy the link.'));
    }

    share( affiliateLink: string ) {
        if ( this.ngNavigatorShareService.canShare() ) {
            this.ngNavigatorShareService.share( {
                title: '',
                url: affiliateLink,
                files: []
            } ).then( () => {
                return;
            } ).catch( ( error ) => {
                console.log( 'Error occurs while sharing in: ' + error );
            } );
        }
    }

    handleNavigate() {
        const url = this.router.createUrlTree( [`/#/dashboard/sites/campaigns/details/${this.campaignId}/affiliated`],
            { queryParams: { tabIndex: this.tabIndex } } );
        window.open( this.decodeUrlTree( url ), '_blank' );
    }

    private decodeUrlTree( url: UrlTree ) {
        return decodeURIComponent( url.toString() );
    }

    protected readonly NoticeType = NoticeType;
}

import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CustomCreative, SubId } from '../../models';
import { AlertsService, LocalizationService } from '../../services';
import { NoticeType } from '../../models/at-notice/at-nottice.model';

@Component( {
    selector: 'app-creative-links',
    templateUrl: './creative-links.component.html',
    styleUrls: ['./creative-links.component.css']
} )

export class CreativeLinksComponent implements  OnChanges {
    @Input( 'isVisibleCreativeLinks' )
    set setIsVisibleCreativeLinks( isVisibleCreativeLinks: boolean ) {
        this.isVisibleCreativeLinks = isVisibleCreativeLinks;
    };

    constructor(
        private ngNavigatorShareService: NgNavigatorShareService,
        private alertsService: AlertsService,
        private localizationService: LocalizationService
        ) {
    }
    @Input() creativeBoxWidth: number = 0;
    @Input() customCreative: CustomCreative;
    @Input() isDisplayCreativeLinks: boolean;
    @Input() isVisibleCreativeLinks: boolean;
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

    protected readonly NoticeType = NoticeType;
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
                this.alertsService.showSuccess( this.localizationService.localize( 'Text link code is copied.' ) );
                break;
            case this.customCreative.imageLink:
                this.alertsService.showSuccess( this.localizationService.localize( 'Banner link code is copied.' ) );
                break;
            case this.customCreative.trackingTemplate:
                this.alertsService.showSuccess( this.localizationService.localize( 'Tracking Template is copied.' ) );
                break;
            case this.customCreative.finalUrl:
                this.alertsService.showSuccess( this.localizationService.localize( 'Final URL is copied.' ) );
                break;
            default:
                this.alertsService.showSuccess( this.localizationService.localize( 'Affiliate link is copied.' ) );
                break;
        }
    }

    showCopiedFailedAlert() {
        this.alertsService.showError( `${
            this.localizationService.localize( 'Failed to copy the link.' )}
            ${this.localizationService.localize( 'Please try again.' )}` );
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

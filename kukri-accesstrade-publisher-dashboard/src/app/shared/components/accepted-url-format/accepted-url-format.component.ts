
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { AcceptedUrl } from '../../models';

@Component( {
    selector: 'at-accepted-url-format',
    templateUrl: 'accepted-url-format.component.html',
    styleUrls: ['./accepted-url-format.component.scss']
} )

export class AcceptedUrlFormatComponent {

    link: string = 'link1';
    copiedLink: string;
    alertCopiedFailedSwitch: boolean;
    alertCopiedSuccessSwitch: boolean;
    isVisibleAcceptedUrlFormat: boolean = false;
    landingUrls: AcceptedUrl[];
    invalidLandingUrls: AcceptedUrl[];
    isDomainRule: boolean;

    @Output() closeAcceptedUrlFormat = new EventEmitter<boolean>();

    @Input( 'landingUrls' )
    set setLandingUrls( landingUrls: AcceptedUrl[] ) {
        this.landingUrls = landingUrls;
    };

    @Input( 'invalidLandingUrls' )
    set setInvalidLandingUrls( invalidLandingUrls: AcceptedUrl[] ) {
        this.invalidLandingUrls = invalidLandingUrls;
    };

    @Input( 'isVisibleAcceptedUrlFormat' )
    set setVisibleAcceptedUrlFormat( isVisibleAcceptedUrlFormat: boolean ) {
        this.isVisibleAcceptedUrlFormat = isVisibleAcceptedUrlFormat;
    };

    @Input( 'isDomainRule' )
    set setDomainRule( isDomainRule: boolean ) {
        this.isDomainRule = isDomainRule;
    };

    constructor() {
    }

    @HostListener( 'document:click', ['$event'] )
    clickOutsidePopup( event ) {
        const element = document.getElementById( 'acceptUrlsModal' );
        if ( event.target !== element ) {
            return;
        } else {
            this.closeAcceptedUrlFormat.emit( );
        }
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
        this.closeAcceptedUrlFormat.emit( );
    }

    showCopiedSuccessAlert() {
        this.alertCopiedSuccessSwitch = !this.alertCopiedSuccessSwitch;
    }

    showCopiedFailedAlert() {
        this.alertCopiedFailedSwitch = !this.alertCopiedFailedSwitch;
    }
}


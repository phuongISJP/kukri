
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { AcceptedUrl } from '../../models';
import { Clipboard } from "@angular/cdk/clipboard";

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

    constructor(
        private clipboard: Clipboard
    ) {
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

    onCopy( copiedLink: string ) {
        this.clipboard.copy( copiedLink );
        this.copiedLink = copiedLink;
        this.showCopiedSuccessAlert();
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


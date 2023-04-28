
import {Component, EventEmitter, Input, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LocalStorageService } from "../../services/";
import { AcceptedUrl } from '../../models';

@Component( {
    selector: "at-accepted-url-format",
    templateUrl: "accepted-url-format.component.html",
    styleUrls: ['./accepted-url-format.component.css']
} )

export class AcceptedUrlFormatComponent {

    link: string = 'link1';
    copiedLink: string;
    alertCopiedFailedSwitch: boolean;
    alertCopiedSuccessSwitch: boolean;
    isVisibleAcceptedUrlFormat: boolean = false;
    landingUrls: AcceptedUrl[];
    invalidLandingUrls: AcceptedUrl[];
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
    set setisVisibleAcceptedUrlFormat( isVisibleAcceptedUrlFormat: boolean ) {
        this.isVisibleAcceptedUrlFormat = isVisibleAcceptedUrlFormat;
    };

    constructor() {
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


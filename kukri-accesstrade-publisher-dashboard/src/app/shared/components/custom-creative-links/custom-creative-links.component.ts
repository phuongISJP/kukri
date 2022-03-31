import {Component, Input, EventEmitter, Output} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { TutorialContainingPageBaseComponent } from "../../../dashboard/tutorial-containing-page-base/tutorial-containing-page-base.component";
import { LocalStorageService, PublisherAccountService } from "../../services";
import { onboardingStatus, defaultPopupActionsButtonName, defaultPopupOptions } from "../../constants";
import { PopupConfiguration, CreativeLinks, CustomCreative } from '../../models';
import { Router } from '@angular/router';
import { env } from "../../../../environments/environment";
@Component( {
    selector: 'app-custom-creative-links',
    templateUrl: './custom-creative-links.component.html',
    styleUrls: ['./custom-creative-links.component.css']
} )

export class CustomCreativeLinksComponent {
    isVisible: boolean = false;
    copiedLink: string;
    alertAffiliateCopiedSuccessSwitch: boolean;
    alertTextLinkCopiedSuccessSwitch: boolean;
    alertBannerCopiedSuccessSwitch: boolean;
    alertCopiedFailedSwitch: boolean;
    alertTrackingTemplateCopiedSuccessSwitch: boolean;
    alertFinalUrlCopiedSuccessSwitch: boolean;
    isAlertWarningSwitch: boolean;
    isLoading: boolean = false;
    firstAffiliateLinkPopupConfiguration: PopupConfiguration;
    isGetAnAffiliateLinkPopupAllowed: boolean = false
    creativeBoxWidth=window.innerWidth * 0.45;

    @Input() isDisplayCreativeLinks: boolean;
    @Input() customCreative:CustomCreative;

    constructor() { }

    ngOnInit() {
        console.log("component test;this.isDisplayCreativeLinks; ", this.isDisplayCreativeLinks)
        console.log("component test;this.customCreative; ", this.customCreative)
        console.log("component test;creativeBoxWidth; ", this.creativeBoxWidth)
    }

    
    onCopy( isCopied: boolean, copiedLink: string ) {
        if ( isCopied ) {
            this.copiedLink = copiedLink;
        }
    }
}
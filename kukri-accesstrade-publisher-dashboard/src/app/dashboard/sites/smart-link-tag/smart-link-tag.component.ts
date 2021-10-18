import { Component, OnInit } from '@angular/core';
import { SiteService } from '../../../shared/services';
import { SmartLinkTagKeyModel } from "../../../shared/models/smart-link-tag/smart-link-tag.model";
import { PublisherAccountService } from "../../../shared/services/account-settings/publisher-account.service";

@Component( {
    selector: 'app-smart-link-tag',
    templateUrl: './smart-link-tag.component.html'
} )
export class SmartLinkTagComponent implements OnInit {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    isSmartLinkTagEnabled: boolean = false;
    currentSmartLinkTagKey: SmartLinkTagKeyModel = new SmartLinkTagKeyModel();
    generatedScript: string;
    currentSiteId: number;
    alertCopySwitch: boolean;
    constructor( private siteService: SiteService, private publisherAccountService: PublisherAccountService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getIsSmartLinkTagIsEnabled().subscribe(
            ( result: boolean ) => {
                this.isSmartLinkTagEnabled = Boolean( result );
                if ( this.isSmartLinkTagEnabled ) {
                    this.currentSiteId = this.siteService.getCurrentSiteId();
                    this.siteService.getSmartLinkTagKey( this.currentSiteId ).subscribe(
                        response => {
                            this.currentSmartLinkTagKey = response;
                            this.generatedScript = this.createScript();
                            this.isLoading = false;
                        },
                        error => {
                            this.isLoading = false;
                        }
                    )
                } else {
                    this.isLoading = false;
                }
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    createScript() {
        return "<script>\n" +
            "    (function (w, d) {\n" +
            `        w.__atsltk = \"${this.currentSmartLinkTagKey.atsltk}";\n` +
            "        var timestamp = new Date().getTime();\n" +
            "        var s = d.createElement('script');\n" +
            `        s.src = '${this.currentSmartLinkTagKey.url}?cb=' + timestamp;\n` +
            "        s.async = true;\n" +
            "        var e = d.getElementsByTagName('script')[0];\n" +
            "        e.parentNode.insertBefore(s, e);\n" +
            "    })(window, document);\n" +
            "</script>";
    }

    generateScript() {
        this.isLoading = true;
        this.siteService.generateSmartLinkTagKey( this.currentSiteId ).subscribe(
            response => {
                this.currentSmartLinkTagKey = response;
                this.generatedScript = this.createScript();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    onCopy( isCopied: boolean ) {
        if ( this.isCopied ) {
            this.isCopied = true;
            this.alertCopySwitch = !this.alertCopySwitch;
        }
    }
}

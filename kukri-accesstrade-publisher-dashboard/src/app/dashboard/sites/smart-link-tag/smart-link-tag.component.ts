import { Component, OnInit } from '@angular/core';
import { SiteService } from '../../../shared/services';
import { SmartLinkTagKeyDetailsModel } from "../../../shared/models/smart-link-tag/smart-link-tag.model";
import { PublisherAccountService } from "../../../shared/services/account-settings/publisher-account.service";

@Component( {
    selector: 'app-smart-link-tag',
    templateUrl: './smart-link-tag.component.html'
} )
export class SmartLinkTagComponent implements OnInit {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isSmartLinkTagEnabled: boolean = false;
    currentSmartLinkTagKeyDetails: SmartLinkTagKeyDetailsModel = new SmartLinkTagKeyDetailsModel();
    generatedScript: string;
    currentSiteId: number;
    alertCopySwitch: boolean;
    constructor( private siteService: SiteService, private publisherAccountService: PublisherAccountService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getIsSmartLinkTagIsEnabled().subscribe(
            ( result: any ) => {
                this.isSmartLinkTagEnabled = this.convertToBoolean( result );
                if ( this.isSmartLinkTagEnabled ) {
                    this.currentSiteId = this.siteService.getCurrentSiteId();
                    this.siteService.getSmartLinkTagKey( this.currentSiteId ).subscribe(
                        response => {
                            this.currentSmartLinkTagKeyDetails = response;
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

    convertToBoolean( input: any ): boolean {
        return input == true || input && input.toLowerCase() === 'true';
    }

    createScript() {
        return `            <script>
                (function (w, d) {
                    w.__atsltk = "${this.currentSmartLinkTagKeyDetails.key}";
                    var timestamp = new Date().getTime();
                    var s = d.createElement('script'); 
                    s.src = '${this.currentSmartLinkTagKeyDetails.url}?cb=' +  timestamp; 
                    s.async = true; 
                    var e = d.getElementsByTagName('script')[0]; 
                    e.parentNode.insertBefore(s, e); 
                })(window, document); 
            </script>`;
    }

    generateScript() {
        this.isLoading = true;
        this.siteService.generateSmartLinkTagKey( this.currentSiteId ).subscribe(
            response => {
                this.currentSmartLinkTagKeyDetails = response;
                this.generatedScript = this.createScript();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.alertCopySwitch = !this.alertCopySwitch;
        }
    }
}

import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { CustomCreative } from '../../../../../shared/models';

@Component( {
    templateUrl: 'list-custom-creatives.component.html'
})

export class ListCustomCreativesComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isCopied: boolean = false;
    isCopyFailed: boolean = false;
    isModalOpened: boolean = false;
    campaignId: number;
    siteId: number;
    newCustomCreative: CustomCreative = new CustomCreative();
    selectedCustomCreative: CustomCreative = new CustomCreative();
    customCreatives: CustomCreative[] = [];

    constructor( private campaignService: CampaignService, private siteService: SiteService, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();

        this.route.parent.params
            .flatMap( params => {
                this.campaignId = parseInt( params['campaignId'] );
                return this.campaignService.listCustomCreatives( this.siteId, this.campaignId );
            })
            .subscribe(( customCreatives: CustomCreative[] ) => {
                this.customCreatives = customCreatives;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    onCopy( isCopied: boolean, copiedCustomCreative: CustomCreative ) {
        this.isCopyFailed = false;
        this.isCopied = false;

        if ( isCopied ) {
            this.isCopied = true;
        } else {
            this.isCopyFailed = true;
        }
    }

    generate() {
        this.isLoading = true;
        this.isModalOpened = false;
        this.isFailed = false;

        this.campaignService.generateCustomCreative( this.siteId, this.campaignId, this.newCustomCreative ).subscribe(
            ( generatedCustomCreative: CustomCreative ) => {
                this.selectedCustomCreative = generatedCustomCreative;
                this.isModalOpened = true;
                this.ngOnInit();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
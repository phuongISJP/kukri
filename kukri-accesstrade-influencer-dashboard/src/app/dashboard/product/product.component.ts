import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import {
    CampaignService,
    ProductService,
    SiteService,
    ShorterUrlService
} from '../../shared/services';
import { ProductDetails, RewardDetails } from '../../shared/models';
import { BaseComponent } from '../../shared/components/base.component';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { ImageService } from "../../shared/services/common/image.service";

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css']
})
export class ProductComponent extends BaseComponent implements OnInit {
    productDetails: ProductDetails;
    siteId: string = '';
    productId: string = '';
    canShare: boolean = false;
    constructor( private route: ActivatedRoute,
        private location: Location,
        private productService: ProductService,
        private campaignService: CampaignService,
        private router: Router,
        private siteService: SiteService,
        private ngNavigatorShareService: NgNavigatorShareService,
        private shorterUrlService: ShorterUrlService,
        private imageService: ImageService) {
        super();
        this.siteId = this.siteService.getCurrentSiteId();
        this.canShare = this.ngNavigatorShareService.canShare();
    }

    ngOnInit() {
        this.route.params.subscribe( params => {
            this.productId = params.productId;
            this.showLoader();
            this.productService.findProductDetails( this.siteId, this.productId ).subscribe( ( response: ProductDetails ) => {
                    this.productDetails = response;
                    this.productDetails.landingUrl = decodeURIComponent( this.productDetails.landingUrl );
                    this.hideLoader();
                },
                error => {
                    this.hideLoader();
                    this.navigatePageNotFound();
                } );
        } );
    }

    buyToEarn() {
        if ( this.productDetails.isAffiliated ) {
            this.openProductLandingUrl( this.productDetails.clickUrl );
        } else {
            this.applyCampaign( url => {
                const newTab = window.open();
                newTab.location.href = url;
            });
        }
    }

    shareToEarn() {
        if ( this.productDetails.isAffiliated ) {
            this.processShareUrl();
        } else {
            this.applyCampaign( url => {
                this.processShareUrl();
            });
        }
    }

    processShareUrl() {
        if (this.isCreative()) {
            this.share(this.productDetails.landingUrl, []);
        } else {
            this.shorterUrlService.findShorterUrl(this.productDetails.clickUrl, this.productDetails.campaignId)
                .subscribe((shorterUrl: string) => {
                    this.share(shorterUrl, []);
                });
        }
    }

    applyCampaign( next: ( url: string ) => void ) {
        this.showLoader();
        const campaignIds = [this.productDetails.campaignId];
        this.campaignService.applyCampaigns( this.siteId, campaignIds ).subscribe(() => {
            this.hideLoader();
            this.productDetails.isAffiliated = true;
            next( this.productDetails.landingUrl );
        });
    }

    copyImageLink($isCopied: boolean) {
        console.log( "copy image link" );
    }

    downloadImage( imageUrl: string ): void {
        this.imageService.downloadImage( imageUrl );
    }

    copyAffiliationLink( $isCopied: boolean, link: string ) {
        console.log( "copy affiliation link", link );
    }

    openProductLandingUrl( productLandingUrl: string ) {
        window.open( productLandingUrl );
    }

    close() {
        window.close();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404'] );
    }

    isCreative(): boolean {
        return this.productDetails.price == 0;
    }

    share(shorterUrl: string, files: any[]) {
        this.ngNavigatorShareService.share({
            title: '',
            url: shorterUrl,
            files: files
        }).then(() => {
            return;
        }).catch((error) => {
            console.log( 'Error occurs while sharing in: ' + error );
        });
    }

     back() {
         this.location.back();
     }
}

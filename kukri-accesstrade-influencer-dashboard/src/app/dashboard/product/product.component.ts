import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { CampaignService, ProductService, SiteService } from '../../shared/services';
import { ProductDetails } from '../../shared/models';
import { BaseComponent } from '../../shared/components/base.component';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css']
})
export class ProductComponent extends BaseComponent implements OnInit {
    productDetails: ProductDetails;
    siteId: string = '';
    productId: string = '';
    constructor( private route: ActivatedRoute,
        private location: Location,
        private productService: ProductService,
        private campaignService: CampaignService,
        private router: Router,
        private siteService: SiteService ) {
        super();
        this.siteId = this.siteService.getCurrentSiteId();
    }

    ngOnInit() {
        this.route.params.subscribe( params => {
            this.productId = params.productId;
            this.showLoader();
            this.productService.findProductDetails( this.siteId, this.productId ).subscribe( ( response: ProductDetails ) => {
                    this.productDetails = response;
                    console.log( this.productDetails );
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
            this.openProductLandingUrl( this.productDetails.landingUrl );
        } else {
            this.applyCampaign( url => {
                const newTab = window.open();
                newTab.location.href = url;
            });
        }
    }

    shareToEarn( shareFaceBookButton ) {
        if ( this.productDetails.isAffiliated ) {
            shareFaceBookButton.click();
        } else {
            this.applyCampaign( url => {
                shareFaceBookButton.click();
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

    openProductLandingUrl( productLandingUrl: string ) {
        window.open( productLandingUrl );
    }

    close() {
        window.close();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404'] );
    }
}

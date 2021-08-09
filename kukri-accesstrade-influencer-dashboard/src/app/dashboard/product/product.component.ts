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
        private shorterUrlService: ShorterUrlService ) {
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
            this.openProductLandingUrl( this.productDetails.landingUrl );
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
        this.shorterUrlService.findShorterUrl( this.productDetails.landingUrl, this.productDetails.campaignId )
        .subscribe( ( shorterUrl: string ) => {
            if (this.isCreative()) {
                var file = this.convertToFile(this.productDetails.base64EncodedImage);
                this.share(shorterUrl, file);
            } else {
                this.share(shorterUrl, []);
            }
        });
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

    convertToFile(base64EncodedImage) {
        if (base64EncodedImage != null) {
            const byteString = window.atob(base64EncodedImage);
            const arrayBuffer = new ArrayBuffer(byteString.length);
            const int8Array = new Uint8Array(arrayBuffer);
            for (let i = 0; i < byteString.length; i++) {
                int8Array[i] = byteString.charCodeAt(i);
            }
            const blob = new Blob([int8Array], { type: 'image/png' });
            return [new File([blob], 'image.jpg', {type: 'image/jpeg'})];
        }
        return [];
     }

     back() {
         this.location.back();
     }
}

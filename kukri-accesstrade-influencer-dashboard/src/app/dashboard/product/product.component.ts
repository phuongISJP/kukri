import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { NgNavigatorShareService } from 'ng-navigator-share';
import {
    CampaignService,
    FileService,
    ProductService,
    ShorterUrlService,
    SiteService
} from '../../shared/services';
import { ProductDetails, Campaign, Site } from '../../shared/models';
import { BaseComponent } from '../../shared/components/base.component';
import { selfConversion } from 'src/app/shared';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css']
})
export class ProductComponent extends BaseComponent implements OnInit {
    productDetails: ProductDetails;
    noImage: string = "assets/images/non-img.png";
    siteId: string = '';
    productId: string = '';
    canShare: boolean = false;
    canShowSuccessMessage: boolean = false;
    successMessage: string = "";
    shortedUrl: string = "";
    isEcommerceCampaign: boolean = false;
    canBuy: boolean = false;

    constructor( private route: ActivatedRoute,
        private location: Location,
        private productService: ProductService,
        private campaignService: CampaignService,
        private router: Router,
        private siteService: SiteService,
        private ngNavigatorShareService: NgNavigatorShareService,
        private shorterUrlService: ShorterUrlService,
        private fileService: FileService ) {
        super();
        this.siteId = this.siteService.getCurrentSiteId();
        this.canShare = this.ngNavigatorShareService.canShare();
    }

    ngOnInit() {
        this.route.params.subscribe( params => {
            this.productId = params.productId;
            this.showLoader();
            this.findProducts( this.siteId );
        } );
    }

    findProducts( siteId: string ) {
        this.productService.findProductDetails( siteId, this.productId ).subscribe( ( response: ProductDetails ) => {
            this.productDetails = response;
            this.productDetails.landingUrl = decodeURIComponent( this.productDetails.landingUrl );
            if ( this.productDetails.isAffiliated ) {
                this.setShortedUrl();
            } else {
                this.applyCampaign( url => this.setShortedUrl() )
            }
            this.campaignService.getCampaignDetails( Number( this.siteId ), this.productDetails.campaignId ).subscribe(
                ( campaignDetails ) => {
                    this.canBuy = campaignDetails.selfConversion !== selfConversion.NG;
                    if(this.canBuy){
                        this.isEcommerceCampaign = this.isECommerce( campaignDetails );
                    }
                }
            );
        },
        error => {
            this.hideLoader();
            this.navigatePageNotFound();
        } );
    }

    setShortedUrl(): void {
        this.shorterUrlService.findShorterUrl( this.productDetails.clickUrl, this.productDetails.campaignId )
            .subscribe(
                ( shorterUrl: string ) => {
                    this.shortedUrl = shorterUrl;
                    this.hideLoader();
                },
                ( error: any ) => {
                    this.hideLoader();
                    console.log( "Couldn't load the shorted Url", error );
                }
            )
    }

    buyToEarn() {
        this.openProductLandingUrl( this.productDetails.clickUrl );
    }

    shareToEarn() {
        this.processShareUrl();
    }

    processShareUrl() {
        if ( this.isCreative() ) {
            this.share( this.productDetails.landingUrl, [] );
        } else {
            this.share( this.shortedUrl, [] );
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

    downloadImage(): void {
        const base64EncodedImage = this.productDetails.base64EncodedImage;
        if ( base64EncodedImage != null ) {
            const fileName = 'image-' + this.productDetails.id;
            let fileExtension = this.productDetails.imageUrl.split('.').pop();
            let allowedImageExtensions = ['jpeg', 'jpg', 'png', 'svg', 'gif', 'bmp', 'eps'];
            if ( allowedImageExtensions.indexOf(fileExtension.toLowerCase()) < 0 ) {
                fileExtension = "jpg";
            }
            this.fileService.downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension );
        }
    }

    copyLink( $isCopied: boolean ) {
        if ( $isCopied ) {
            this.showSuccessMessage( 'Link copied successful!' );
        }
    }

    showSuccessMessage( message ) {
        this.successMessage = message;
        this.canShowSuccessMessage = true;
    }

    closeSuccessMessage() {
        this.canShowSuccessMessage = false;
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

    share( shorterUrl: string, files: any[] ) {
        this.ngNavigatorShareService.share( {
            title: '',
            url: shorterUrl,
            files: files
        } ).then( () => {
            return;
        } ).catch( ( error ) => {
            console.log( 'Error occurs while sharing in: ', error );
        } );
    }

    back() {
        this.location.back();
    }

    isECommerce(campaignDetails: Campaign) {
        return campaignDetails.categories.filter((category) => category.name == 'E-COMMERCE').length != 0;
    }

    onSocialMediaChanged(site : Site) {
        this.siteId = site.id.toString();
        this.findProducts(site.id.toString());
        if (this.canShowSuccessMessage) {
            this.closeSuccessMessage();
        }
    }
}

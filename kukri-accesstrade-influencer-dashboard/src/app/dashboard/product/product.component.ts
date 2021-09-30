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
import { ProductDetails } from '../../shared/models';
import { BaseComponent } from '../../shared/components/base.component';
const navigator = window.navigator as any;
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
    canShowSuccessMessage: boolean = false;
    successMessage: string = "";
    shortedUrl: string = "";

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
            this.productService.findProductDetails( this.siteId, this.productId ).subscribe( ( response: ProductDetails ) => {
                    this.productDetails = response;
                    this.productDetails.landingUrl = decodeURIComponent( this.productDetails.landingUrl );
                    this.shorterUrlService.findShorterUrl(this.productDetails.clickUrl, this.productDetails.campaignId)
                        .subscribe((shorterUrl: string) => {
                            this.shortedUrl = shorterUrl;
                            this.hideLoader();
                        });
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

    downloadImage( productDetails: ProductDetails ): void {
        const base64EncodedImage = productDetails.base64EncodedImage;
        if ( base64EncodedImage != null ) {
            const fileName = 'image-' + productDetails.id;
            const fileExtension = productDetails.imageUrl.split('.').pop();
            this.fileService.downloadImageFileFromBase64Data( base64EncodedImage, fileName, fileExtension );
            this.showSuccessMessage( 'Image downloaded successful!' );
        }
    }

    processShareImage() {
        const fileName = 'image-' + this.productDetails.id;
        const fileExtension = "image/jpeg";
        console.log( "fileName", fileName );
        console.log( "fileExtension", fileExtension );
        if ( this.productDetails.base64EncodedImage ) {

            let file = this.fileService.createFileFromBase64Data( this.productDetails.base64EncodedImage, fileName, fileExtension );
            console.log( "file", file );
            //this.share( this.shortedUrl, [file] );
            if ( navigator.share ) {
                navigator.share( {
                    title: 'Google',
                    text: 'Save',
                    url: 'https://google.com',
                    files: [file]
                } )
                    .then( () => console.log( 'Successful share' ) )
                    .catch( error => console.log( 'Error sharing', error ) );
            } else {
                console.log( 'share not supported' );
            }
        }
    }

    copyLink( $isCopied: boolean ) {
        if ( $isCopied ) {
            this.showSuccessMessage( 'Link copied successful!' )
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
            return console.log( "shared" );
        } ).catch( ( error ) => {
            console.log( 'Error occurs while sharing in: ', error );
        } );
    }

     back() {
         this.location.back();
     }
}

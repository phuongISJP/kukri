import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit, ViewChild, ElementRef  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ProductService, CampaignService  } from '../../shared/services';
import { ProductDetails } from '../../shared/models';
import { LocalStorageService } from '../../shared/services/common';
import { Router } from '@angular/router';
import { BaseComponent } from '../../shared/components/base.component';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' },
})
export class ProductComponent extends BaseComponent implements OnInit {
    @ViewChild("shareFaceBookButton", {static:true}) shareFaceBookButton: ElementRef;
    productDetails: ProductDetails;
    siteId: string =  '';
    productId: string = '';
    constructor( private route: ActivatedRoute, private location: Location
                , private productService: ProductService
                , private campaignService: CampaignService
                , private router: Router, private localStorageService: LocalStorageService) {
        super();
        this.siteId = this.localStorageService.getStringItem('currentSiteId');
    }

    ngOnInit() {
        this.route.params.subscribe( params => {
            this.productId = params.productId;
            this.showLoader();
            this.productService.findProductDetails(this.siteId, this.productId).subscribe( (res : ProductDetails) => {
                this.productDetails = res;
                this.productDetails.landingUrl = decodeURIComponent(this.productDetails.landingUrl);
                this.hideLoader();
            },
            error => {
                this.hideLoader();
                this.navigatePageNotFound();
            });
        });
       
    }
    
    buyToEarn() {
        if (this.productDetails.isAffiliated) {
            this.openProductLandingUrl(this.productDetails.landingUrl);
        } else {
            this.applyCampaign(url => {
                const newTab = window.open();
                newTab.location.href = url;
            });
        }
    }

    shareToEarn() {
        if (this.productDetails.isAffiliated) {
            this.shareFaceBookButton.nativeElement.click();
        } else {
            this.applyCampaign(url => {
                this.shareFaceBookButton.nativeElement.click();
            });
        }
    }

    applyCampaign( next: (url: string) => void ) {
        this.showLoader();
        const campaignIds = [this.productDetails.campaignId];
        this.campaignService.applyCampaigns( this.siteId, campaignIds ).subscribe(() => {
            this.hideLoader();
            this.productDetails.isAffiliated = true;
            next(this.productDetails.landingUrl);
        });
    }

    openProductLandingUrl(productLandingUrl: string) {
        window.open(productLandingUrl);
    }

    back() {
        this.location.back();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404']);
    }
}

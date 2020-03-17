import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
import { ProductService } from '../../shared/services/product/product.service';
import { CampaignService } from '../../shared/services/campaign/campaign.service';
import { ProductDetails } from '../../shared/models/product-details.model';
import { RewardDetails } from '../../shared/models/reward-details.model';
import { LocalStorageService } from '../../shared/services/common';
import { Router } from '@angular/router';
import { BaseComponent } from '../../shared/components/base.component'

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' },
    providers: [ProductService, CampaignService, LocalStorageService]
})
export class ProductComponent extends BaseComponent implements OnInit {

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
            this.productService.findProductDetails(this.siteId, this.productId).subscribe( (res : ProductDetails) => {
                this.productDetails = res;
            },
            error => {
                this.navigatePageNotFound();
            });
        });
       
    }
    
    applyCampaign(isBuyToEarn: boolean) {
        const productLandingUrl = decodeURIComponent(this.productDetails.clickUrl);
        if (this.productDetails.isAffiliated) {
            window.open(productLandingUrl);
        } else {
            this.showLoader();
            const campaignIds = [this.productDetails.campaignId];
            this.campaignService.applyCampaigns(this.siteId, campaignIds).subscribe( () => {
                this.hideLoader();
                if (isBuyToEarn) {
                    window.open(productLandingUrl);
                }
            });
        }
    }
    
    back() {
        this.location.back();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404']);
    }
}

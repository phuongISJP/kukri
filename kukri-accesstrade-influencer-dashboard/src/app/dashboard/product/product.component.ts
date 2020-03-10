import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
import { ProductService } from '../../shared/services/product/product.service';
import { CampaignService } from '../../shared/services/campaign/campaign.service';
import { ProductDetails } from '../../shared/models/product-details.model';
import { Router } from '@angular/router';
@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' },
    providers: [ProductService, CampaignService]
})
export class ProductComponent implements OnInit {

    productDetails: ProductDetails;
    siteId: string =  localStorage.getItem('currentSiteId');
    productId: string = '';
    constructor( private route: ActivatedRoute, private location: Location
                , private productService: ProductService
                , private campaignService: CampaignService
                , private router: Router) {
    }

    ngOnInit() {
        this.productId = this.route.snapshot.paramMap.get('productId');
        this.productService.findProductDetails(this.siteId, this.productId).subscribe( (res : ProductDetails) => {
            this.productDetails = res;
        },
        error => {
            this.navigatePageNotFound();
        });
    }
    
    applyCampaign() {
        const campaignIds = [this.productDetails.campaign_id];
        this.campaignService.applyCampaigns(this.siteId, campaignIds).subscribe(res => {
        });
    }

    back() {
        this.location.back();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404']);
    }
}

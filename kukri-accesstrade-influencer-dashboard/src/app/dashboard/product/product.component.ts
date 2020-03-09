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

    productName: string = 'FLARE DRESS';
    price: number = 2410000;
    reward: number = 10;
    description: string = 'description';
    productDetails: ProductDetails;
    constructor( private route: ActivatedRoute, private location: Location
                , private productService: ProductService
                , private campaignService: CampaignService
                , private router: Router) {
    }

    ngOnInit() {
        this.productService.findProductDetail(1).subscribe( (res : ProductDetails) => {
            this.productDetails = res;
        },
        error => {
            this.navigatePageNotFound();
        });
    }
    
    applyCampaign() {
        const campaignIds = [this.productDetails.campaign_id];
        this.campaignService.applyCampaigns(this.productDetails.siteId, campaignIds).subscribe(res => {
        });
    }

    back() {
        this.location.back();
    }

    navigatePageNotFound() {
        this.router.navigate( ['/dashboard/404']);
    }
}

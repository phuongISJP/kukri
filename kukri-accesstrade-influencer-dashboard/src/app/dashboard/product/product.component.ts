import { slideInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, map, switchMap } from 'rxjs/operators';
import { Location } from '@angular/common';
import { ProductService } from '../../shared/services/product/product.service';
import { ProductDetails } from '../../shared/models/product-details.model';
@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' },
    providers: [ProductService]
})
export class ProductComponent implements OnInit {

    productName: string = 'FLARE DRESS';
    price: number = 2410000;
    reward: number = 10;
    description: string = 'description';
    productDetails: ProductDetails;
    constructor( private route: ActivatedRoute, private location: Location, private productService: ProductService ) {
    }

    ngOnInit() {
        this.productService.findProductDetail(1).subscribe( (res : ProductDetails) => {
            this.productDetails = res;
        });
    }
    back() {
        this.location.back();
    }
}

import { Component, OnInit, Inject } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { decimalFormatByCountryCode, isDecimalCheckByCountryCode, LOGIN_FACEBOOK_APP_ID } from '../shared/constants';
import { BaseComponent } from '../shared/components';
import { ProductService } from '../shared/services';
import { Product } from '../shared/models';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
})
export class ProductComponent extends BaseComponent implements OnInit {

    product: Product;
    productPrice: number = 0;
    countryCode: string = '';
    decimalFormat: string = '1.0-0';
    isFailed: boolean = false;

    public constructor( @Inject( DOCUMENT ) private document: any,
        private route: ActivatedRoute,
        private productService: ProductService,
        private router: Router,
        private meta: Meta,
        private title: Title ) {
        super();
    }

    ngOnInit() {
        const productId = this.getProductIdFromParameter();
        const subdomain = this.getSubdomain();
        this.countryCode = this.getCountryCodeFrom( subdomain );
        this.prepareProductData( subdomain, productId );
    }

    prepareProductData( subdomain: string, productId: string ) {
        this.showLoader();
        this.productService.getProduct( subdomain, productId, this.countryCode ).subscribe(( product: Product ) => {
            this.product = product;
            this.productPrice = this.getPriceFromProduct();
            const isDecimalCheck = isDecimalCheckByCountryCode.find( item => item.name === this.countryCode.toLowerCase() ).value;
            const decimalFormatItem = isDecimalCheck ? this.countryCode.toLowerCase() + '-' + ( this.productPrice % 1 != 0 ) : this.countryCode.toLowerCase();
            this.decimalFormat = decimalFormatByCountryCode.find( item => item.name === decimalFormatItem ).value.toString();
            this.prepareHeadTag();
            this.hideLoader();
        }, error => {
            if (error.message) {
                this.router.navigate( ['/not-found'] );
            }
            this.hideLoader();
        });
    }

    prepareHeadTag() {
        this.title.setTitle( this.product.name );
        this.meta.addTag( { name: 'robots', content: 'noindex' });
        this.meta.addTag( { property: 'og:title', content: '[ad] ' + this.product.name });
        this.meta.addTag( { property: 'og:type', content: 'website' });
        this.meta.addTag( { property: 'og:url', content: this.getPageUrl() });
        this.meta.addTag( { property: 'og:image', content: this.product.imageUrl });
        this.meta.addTag( { property: 'og:site_name', content: 'ACCESSTRADE' });
        this.meta.addTag( { property: 'og:description', content: this.product.description });
        this.meta.addTag( { property: 'fb:app_id', content: LOGIN_FACEBOOK_APP_ID });
    }

    getPageUrl(): string {
        return this.document.location.href;
    }

    getCountryCodeFrom(subdomain: string): string {
        return subdomain.substr(subdomain.length - 2, 2);
    }

    getProductIdFromParameter(): string {
        return this.route.snapshot.queryParamMap.get( 'p' );
    }

    getSubdomain(): string {
        return this.document.location.hostname.split( '.' )[0];
    }

    getPriceFromProduct(): number {
        return this.product.discountedPrice == null ? this.product.price : this.product.discountedPrice;
    }

    onNavigate() {
        window.open( this.product.trackingUrl );
    }
}

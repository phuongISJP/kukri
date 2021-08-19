import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LOGIN_GOOGLE_APP_ID } from '../shared/constants';
import { BaseComponent } from '../shared/components';
import { ProductService } from '../shared/services';
import { Product } from '../shared/models';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
})
export class ProductComponent extends BaseComponent implements OnInit {

    product: Product;
    countryCode: string;

    public constructor( @Inject( DOCUMENT ) private document: any,
        @Inject(PLATFORM_ID) private platformId: any,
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
        this.prepareProductData( subdomain, productId, this.countryCode );
    }

    prepareProductData( subdomain: string, productId: string, countryCode: string ) {
        this.showLoader();
        this.productService.getProduct( subdomain, productId, countryCode ).subscribe(( product: Product ) => {
            this.product = product;
            this.prepareHeadTag();
            this.alignCreativeImage();
            this.hideLoader();
        }, error => {
            this.router.navigate( ['/not-found'] );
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
        this.meta.addTag( { property: 'gg:app_id', content: LOGIN_GOOGLE_APP_ID });
    }

    getPageUrl(): string {
        return this.document.location.href.replace( 'http://', 'https://' );
    }

    getCountryCodeFrom( subdomain: string ): string {
        return subdomain.substr( subdomain.length - 2, 2 );
    }

    getProductIdFromParameter(): string {
        return this.route.snapshot.queryParamMap.get( 'p' );
    }

    getSubdomain(): string {
        return this.document.location.hostname.split( '.' )[0];
    }

    onNavigate() {
        window.open( this.product.trackingUrl );
    }

    get isCreative() {
        return this.product && this.product.price === 0;
    }

    alignCreativeImage() {
        if ( this.isCreative && isPlatformBrowser( this.platformId ) ) {
            this.waitForElementsToBeRendered( ['product-img', 'product-footer'], () => {
                const image = window.document.getElementById( 'product-img' );
                const footer = window.document.getElementById( 'product-footer' );
                if ( image && footer ) {
                    const imageHeight = image.clientHeight;
                    const footerHeight = footer.clientHeight;
                    const windowHeight = window.innerHeight;
                    const marginTop = ( windowHeight - footerHeight - imageHeight ) / 2;
                    image.style.marginTop = marginTop + "px";
                }
            });
        }
    }

    waitForElementsToBeRendered( ids: string[], next ) {
        let retries = 0;
        const interval = setInterval(() => {
            retries++;
            if ( retries > 50 ) {
                clearInterval( interval );
            }
            if ( ids.every( id => !!window.document.getElementById( id ) ) ) {
                clearInterval( interval );
                next();
            }
        }, 100 )
    }
}

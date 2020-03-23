import { inject, TestBed, tick, fakeAsync } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { ProductComponent } from '../../app/product/product.component';
import { ProductService } from '../../app/shared/services';
import { LOGIN_FACEBOOK_APP_ID } from '../../app/shared/constants';
import { Product } from '../../app/shared/models';

export class MockMeta {
    addTag(tag: any): any {
        return null;
    };
}

export class MockTitle {
    setTitle(newTitle: string): void {};
}

export class MockActivatedRoute {

}

export class MockRouter {
    navigate( commands: any[] ): Promise<boolean> {
        return null;
    }
}

export class MockProductService {
    getProduct( subdomain: string, productId: string, countryCode: string ): Observable<Product> {
        return null;
    }
}

describe( 'ProductComponent Test', () => {
    let underTest: ProductComponent;
    let mockMeta: Meta;
    let mockTitle: Title;
    let mockActivatedRoute: ActivatedRoute;
    let mockRouter: Router;
    let mockProductService: ProductService;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ProductComponent,
                { provide: Meta, useValue: new MockMeta() },
                { provide: Title, useValue: new MockTitle() },
                { provide: ActivatedRoute, useValue: new MockActivatedRoute() },
                { provide: Router, useValue: new MockRouter() },
                { provide: ProductService, useValue: new MockProductService() }]
        });
    });

    beforeEach( inject( [ProductComponent, Meta, Title, ActivatedRoute, Router, ProductService], (
        productComponent: ProductComponent, meta: Meta, title: Title, route: ActivatedRoute,
        router: Router, productService: ProductService
    ) => {
        underTest = productComponent;
        mockMeta = meta;
        mockTitle = title;
        mockActivatedRoute = route;
        mockRouter = router;
        mockProductService = productService;
    }) );

    it( 'Method ngOnInit SHOULD call prepare product data method WHEN called', () => {
        // given
        const productId: string = 'productId';
        const subdomain: string = 'subdomain';
        const countryCode: string = 'countryCode';
        spyOn( underTest, 'getProductIdFromParameter' ).and.returnValue( productId );
        spyOn( underTest, 'getSubdomain' ).and.returnValue( subdomain );
        spyOn( underTest, 'getCountryCodeFrom' ).and.returnValue( countryCode );
        spyOn( underTest, 'prepareProductData' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toBe( countryCode );
        expect( underTest.prepareProductData ).toHaveBeenCalledWith( subdomain, productId );
    });

    it( 'Method prepareProductData SHOULD prepare product data WHEN not occurred error', fakeAsync(() => {
        // given
        const productId: string = 'productId';
        const subdomain: string = 'subdomain';
        const countryCode: string = 'TH';
        const productPrice: number = 10.1;
        const product: Product = new Product();
        spyOn( mockProductService, 'getProduct' ).and.returnValue( of( product ) );
        spyOn( underTest, 'getPriceFromProduct' ).and.returnValue( productPrice );
        spyOn( underTest, 'prepareHeadTag' ).and.stub();
        underTest.countryCode = countryCode;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.prepareProductData( subdomain, productId );

        // then
        expect( product ).toBe( underTest.product );
        expect( productPrice ).toBe( underTest.productPrice );
        expect( '1.2-2' ).toBe( underTest.decimalFormat );
        expect( underTest.prepareHeadTag ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    }) );

    it( 'Method prepareProductData SHOULD route not found page WHEN occurred error', fakeAsync(() => {
        // given
        const productId: string = 'productId';
        const subdomain: string = 'subdomain';
        const countryCode: string = 'TH';
        underTest.countryCode = countryCode;
        spyOn( mockProductService, 'getProduct' ).and.returnValue( throwError( '' ) );
        spyOn( underTest, 'prepareHeadTag' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.prepareProductData( subdomain, productId );

        // then
        expect( '1.0-0' ).toBe( underTest.decimalFormat );
        expect( underTest.product ).toEqual( new Product() );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/not-found'] );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    }) );

    it( 'Method prepareHeadTag SHOULD set correct head tags WHEN called', () => {
        // given
        const productName: string = 'productName';
        const landingUrl: string = 'landingUrl';
        const imageUrl: string = 'imageUrl';
        const description: string = 'description';
        let product: Product = new Product();
        product.name = productName;
        product.landingUrl = landingUrl;
        product.imageUrl = imageUrl;
        product.description = description;
        underTest.product = product;
        let head: Element = document.createElement('head');
        spyOn( underTest, 'getHeadElement' ).and.returnValue( head );
        spyOn( mockTitle, 'setTitle' ).and.stub();
        spyOn( mockMeta, 'addTag' ).and.stub();

        // when
        underTest.prepareHeadTag();

        // then
        expect( head.getAttribute('prefix') ).toEqual( 'og: http://ogp.me/ns# fb: http://ogp.me/ns/fb# article: http://ogp.me/ns/article#' );
        expect( mockTitle.setTitle ).toHaveBeenCalledWith( productName );
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { name: 'robots', content: 'noindex' });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:title', content: '[ad] productName' });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:type', content: 'website' });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:url', content: landingUrl });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:image', content: imageUrl });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:site_name', content: 'ACCESSTRADE' });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'og:description', content: description });
        expect( mockMeta.addTag ).toHaveBeenCalledWith( { property: 'fb:app_id', content: LOGIN_FACEBOOK_APP_ID });
    });

    it( 'Method getCountryCodeFrom SHOULD return correct country code WHEN called', () => {
        // given
        const subdomain: string = 'my-best-selection-9876-123456-my';

        // when
        const actual = underTest.getCountryCodeFrom( subdomain );

        // then
        expect( actual ).toBe( 'my' );
    });

    it( 'Method getPriceFromProduct SHOULD return discounted price WHEN discounted price is not null', () => {
        // given
        const price: number = 1000;
        const discountedPrice: number = 900;
        let product: Product = new Product();
        product.price = price;
        product.discountedPrice = discountedPrice;
        underTest.product = product;

        // when
        const actual = underTest.getPriceFromProduct();

        // then
        expect( actual ).toBe( discountedPrice );
    });

    it( 'Method getPriceFromProduct SHOULD return price WHEN discounted price is null', () => {
        // given
        const price: number = 1000;
        let product: Product = new Product();
        product.price = price;
        underTest.product = product;

        // when
        const actual = underTest.getPriceFromProduct();

        // then
        expect( actual ).toBe( price );
    });
});
import { Assert } from 'src/test/assert';
import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    PromoCategory,
    VoucherConditions,
    VoucherService
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    postDataAndExtractResult( path: string, data: any ): Observable<any> {
        return of( path );
    }

    getData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'VoucherService Test', () => {
    let underTest: VoucherService;
    const mockApiService = new MockApiService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [VoucherService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [VoucherService], (
        voucherService: VoucherService ) => {
        underTest = voucherService;
    } ) );

    it( 'Method getPromoCategories SHOULD get promo categories data WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/promo-categories?siteId=1&type=ALL';
        const site: number = 1;
        const expected: PromoCategory[] = [];
        const conditions: VoucherConditions = new VoucherConditions();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getPromoCategories( site, conditions );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method getPromos SHOULD get promos data WHEN called', () => {
        // given
        const url: string = '/v1/publishers/me/promos?siteId=1&size=10&startIndex=1&type=ALL&promoCategory=category';
        const site: number = 1;
        const expected: PromoCategory[] = [];
        const conditions: VoucherConditions = new VoucherConditions();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getPromos( site, conditions, 'category', 10, 1 );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( url );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );
} );

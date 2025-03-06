import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    ProductFeedSynchronizationRequest,
    ProductFeedSynchronizationService
} from '../../../../app';
import { Observable, of } from 'rxjs';
import { Assert } from '../../../assert';

export class MockApiService {
    postDataAndExtractResult( path: string, data: any ): Observable<any> {
        return null;
    }
}

describe( 'ProductFeedSynchronizationService Test', () => {
    let underTest: ProductFeedSynchronizationService;
    const mockApiService: MockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ProductFeedSynchronizationService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [ProductFeedSynchronizationService], (
        productFeedSynchronizationService: ProductFeedSynchronizationService ) => {
        underTest = productFeedSynchronizationService;
    } ) );

    it( 'Method synchronizeProductFeed SHOULD return correct data WHEN called', () => {
        // given
        const expected = 200;
        const campaignId = 10;
        const api = '/v1/staff/product-feed-synchronization';
        spyOn( mockApiService, 'postDataAndExtractResult' ).and.returnValue( of( expected ) );
        const productFeedSynchronizationRequest: ProductFeedSynchronizationRequest = new ProductFeedSynchronizationRequest( campaignId );

        // when
        underTest.synchronizeProductFeed( campaignId ).subscribe( actual => {
            // then
            expect( mockApiService.postDataAndExtractResult ).toHaveBeenCalledWith( api, productFeedSynchronizationRequest );
            expect( actual ).toEqual( expected );
        } );
    } );
} )

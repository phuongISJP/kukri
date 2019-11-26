import { inject, TestBed } from '@angular/core/testing';
import { ApiService, FieldMappingService, CampaignConversionFieldMappings } from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }

    postDataAndExtractResult( path: string, data: any ): Observable<boolean> {
        return null;
    }
}

describe( 'FieldMappingService Test', () => {
    let underTest: FieldMappingService;
    let mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ FieldMappingService,
                { provide: ApiService, useValue: mockApiService } ]
        } );
    } );

    beforeEach( inject( [ FieldMappingService ], ( fieldMappingService: FieldMappingService ) => {
        underTest = fieldMappingService;
    } ) );

    it( 'Method getFieldMappings SHOULD return correct data WHEN called', () => {
        // given
        let expected = "data";
        spyOn( mockApiService, 'getData' ).and.returnValue( of( "data" ) );

        // when
        let actual = underTest.getFieldMappings( 123 );

        // then
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        )
    } );

    it( 'Method upsert SHOULD work correctly WHEN called', () => {
        // given
        const campaignId: number = 1;
        const setting: CampaignConversionFieldMappings = new CampaignConversionFieldMappings();
        const expected = "expected";
        spyOn( mockApiService, 'postDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.upsert( campaignId, setting );

        // then
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        )
    });
} );
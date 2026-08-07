import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    CampaignConversionBranchCodeMapping,
    CampaignConversionFieldMappings,
    FieldMappingService
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }

    postDataAndExtractResult( path: string, data: any ): Observable<string> {
        return null;
    }

    deleteData( path: string ): Observable<any> {
        return of( path );
    }
}

describe( 'FieldMappingService Test', () => {
    let underTest: FieldMappingService;
    const mockApiService = new MockApiService();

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
        const expected = "data";
        spyOn( mockApiService, 'getData' ).and.returnValue( of( "data" ) );

        // when
        const actual = underTest.getFieldMappings( 123 );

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

    it( 'Method getBranchCodeMapping SHOULD return correct data WHEN called', () => {
        // given
        const expected = "data";
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.getBranchCodeMapping( 123 );

        // then
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
        expect( mockApiService.getData )
            .toHaveBeenCalledWith( '/v1/staff/campaigns/123/branch-code-mapping' );
    } );

    it( 'Method upsertBranchCodeMapping SHOULD work correctly WHEN called', () => {
        // given
        const campaignId: number = 1;
        const branchCodeMapping =
            new CampaignConversionBranchCodeMapping( 5, 2 );
        const expected = "expected";
        spyOn( mockApiService, 'postDataAndExtractResult' )
            .and.returnValue( of( expected ) );

        // when
        const actual = underTest.upsertBranchCodeMapping( campaignId,
            branchCodeMapping );

        // then
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
        expect( mockApiService.postDataAndExtractResult ).toHaveBeenCalledWith(
            '/v1/staff/campaigns/branch-code-mapping/upsert',
            { campaignId, branchCodeMapping } );
    } );

    it( 'Method deleteBranchCodeMapping SHOULD work correctly WHEN called', () => {
        // given
        const expected = "deleted";
        spyOn( mockApiService, 'deleteData' ).and.returnValue( of( expected ) );

        // when
        const actual = underTest.deleteBranchCodeMapping( 123 );

        // then
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
        expect( mockApiService.deleteData )
            .toHaveBeenCalledWith( '/v1/staff/campaigns/123/branch-code-mapping' );
    } );
} );

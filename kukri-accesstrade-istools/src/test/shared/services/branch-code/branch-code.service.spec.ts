import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    BranchCodeService,
    CampaignConversionBranchCodeMapping,
    ConversionReportItem,
    FieldMappingService
} from '../../../../app';

class MockFieldMappingService {
    getBranchCodeMapping( campaignId: number ): Observable<any> {
        return of( null );
    }
}

function reportItem( campaignId: number, verificationId: string ): ConversionReportItem {
    const item = new ConversionReportItem();
    item.campaignId = campaignId;
    item.verificationId = verificationId;
    return item;
}

describe( 'BranchCodeService Test', () => {

    let underTest: BranchCodeService;
    const mockFieldMappingService = new MockFieldMappingService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ BranchCodeService,
                { provide: FieldMappingService, useValue: mockFieldMappingService } ]
        } );
    } );

    beforeEach( inject( [ BranchCodeService ], ( branchCodeService: BranchCodeService ) => {
        underTest = branchCodeService;
    } ) );

    it( 'Method applyBranchCodes SHOULD set branch code and return true WHEN mapping found and verification id long enough', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ) ];
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( new CampaignConversionBranchCodeMapping( 3, 6 ) ) );

        // when
        const actual = underTest.applyBranchCodes( items );

        // then
        actual.subscribe( showBranchCodeColumn => {
            expect( showBranchCodeColumn ).toBe( true );
            expect( items[0].branchCode ).toBe( 'ABCDEF' );
        } );
    } );

    it( 'Method applyBranchCodes SHOULD return false and empty branch code WHEN no mapping is configured for the campaign', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ) ];
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' ).and.returnValue( of( null ) );

        // when
        const actual = underTest.applyBranchCodes( items );

        // then
        actual.subscribe( showBranchCodeColumn => {
            expect( showBranchCodeColumn ).toBe( false );
            expect( items[0].branchCode ).toBe( '' );
        } );
    } );

    it( 'Method applyBranchCodes SHOULD only fetch each distinct campaign mapping once WHEN called again with cached campaign ids', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ), reportItem( 1, 'TX-GHIJKL-002' ) ];
        const getBranchCodeMappingSpy = spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( new CampaignConversionBranchCodeMapping( 3, 6 ) ) );

        // when
        underTest.applyBranchCodes( items ).subscribe();
        underTest.applyBranchCodes( items ).subscribe();

        // then
        expect( getBranchCodeMappingSpy.calls.count() ).toBe( 1 );
    } );

    it( 'Method applyBranchCodes SHOULD retry a failed campaign lookup WHEN called again WITHOUT caching the failure', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ) ];
        const getBranchCodeMappingSpy = spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( throwError( 'network error' ) );

        // when
        underTest.applyBranchCodes( items ).subscribe( showBranchCodeColumn => {
            expect( showBranchCodeColumn ).toBe( false );
            expect( items[0].branchCode ).toBe( '' );
        } );
        underTest.applyBranchCodes( items ).subscribe();

        // then
        expect( getBranchCodeMappingSpy.calls.count() ).toBe( 2 );
    } );

    it( 'Method resetCache SHOULD force a refetch WHEN called for a previously resolved campaign', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ) ];
        const getBranchCodeMappingSpy = spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( new CampaignConversionBranchCodeMapping( 3, 6 ) ) );

        // when
        underTest.applyBranchCodes( items ).subscribe();
        underTest.resetCache();
        underTest.applyBranchCodes( items ).subscribe();

        // then
        expect( getBranchCodeMappingSpy.calls.count() ).toBe( 2 );
    } );

    it( 'Method applyBranchCodes SHOULD set empty branch code WHEN verification id is shorter than target index plus length', () => {
        // given
        const items = [ reportItem( 1, 'AB' ) ];
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( new CampaignConversionBranchCodeMapping( 3, 6 ) ) );

        // when
        const actual = underTest.applyBranchCodes( items );

        // then
        actual.subscribe( showBranchCodeColumn => {
            expect( showBranchCodeColumn ).toBe( false );
            expect( items[0].branchCode ).toBe( '' );
        } );
    } );

    it( 'Method applyBranchCodes SHOULD set empty branch code WHEN mapping length is zero', () => {
        // given
        const items = [ reportItem( 1, 'TX-ABCDEF-001' ) ];
        spyOn( mockFieldMappingService, 'getBranchCodeMapping' )
            .and.returnValue( of( new CampaignConversionBranchCodeMapping( 3, 0 ) ) );

        // when
        const actual = underTest.applyBranchCodes( items );

        // then
        actual.subscribe( showBranchCodeColumn => {
            expect( showBranchCodeColumn ).toBe( false );
            expect( items[0].branchCode ).toBe( '' );
        } );
    } );
} );

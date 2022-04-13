import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    ConversionMassApprovalConditions,
    ConversionMassApprovalUpdate,
    MassApprovalService,
    updateIdType,
} from '../../../../../app';
import { of, Observable } from 'rxjs';
import { Assert } from 'src/test/assert';

export class MockApiService {
    putDataAndExtractResult( path: string, data: any ): Observable<any> {
        return of( path );
    }
}

describe( 'MassApprovalService Test', () => {
    let underTest: MassApprovalService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [MassApprovalService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [MassApprovalService], (
        massApprovalService: MassApprovalService ) => {
        underTest = massApprovalService;
    } ) );

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it( 'Method updateConversionStatus SHOULD send correct conditions WHEN called', () => {
        // given
        const url: string = '/v1/staff/conversion/mass-approval';
        const expected: boolean = true;
        const conditions = new ConversionMassApprovalConditions();
        conditions.selectedCampaignId = 1;
        conditions.selectedCampaignName = 'campaign name';
        conditions.selectedConversionStatus = 'APPROVED';
        conditions.selectedConfirmationDate = '2020-02-17';
        conditions.selectedConversionIdType = updateIdType.conversionId;
        conditions.ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', '2020-02-17' );

        spyOn( underTest, 'createConversionMassApprovalUpdate' ).and.returnValue( conversionMassApprovalUpdate );
        spyOn( underTest, 'createMultipleIdsParameter' ).and.stub();
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.updateConversionStatus( conditions );

        // then
        expect( underTest.createConversionMassApprovalUpdate ).toHaveBeenCalledWith( conditions );
        expect( underTest.createMultipleIdsParameter ).toHaveBeenCalledWith( updateIdType.conversionId, conditions.ids, conversionMassApprovalUpdate );
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, conversionMassApprovalUpdate );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given idType is conversionId', () => {
        // given
        const idType = updateIdType.conversionId;
        const ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', '2020-02-17' );
        const conversionIds: number[] = [1, 2, 3];
        const formattedIds: string[] = ['1', '2', '3'];
        spyOn( underTest, 'convertConversionIdsFormat' ).and.returnValue( conversionIds );

        // when
        underTest.createMultipleIdsParameter( idType, ids, conversionMassApprovalUpdate );

        // then
        expect( underTest.convertConversionIdsFormat ).toHaveBeenCalledWith( formattedIds );
        expect( conversionMassApprovalUpdate.conversionIds.length ).toBe( 3 );
        expect( conversionMassApprovalUpdate.conversionIds ).toEqual( conversionIds );
        expect( conversionMassApprovalUpdate.transactionIds.length ).toBe( 0 );
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given idType is transactionId', () => {
        // given
        const idType = updateIdType.transactionId;
        const ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', '2020-02-17' );
        const expectedParameters: string[] = ['1', '2', '3'];
        spyOn( underTest, 'convertConversionIdsFormat' ).and.stub();

        // when
        underTest.createMultipleIdsParameter( idType, ids, conversionMassApprovalUpdate );

        // then
        expect( conversionMassApprovalUpdate.transactionIds.length ).toBe( 3 );
        expect( conversionMassApprovalUpdate.transactionIds[1] ).toEqual( expectedParameters[1] );
        expect( conversionMassApprovalUpdate.transactionIds[2] ).toEqual( expectedParameters[2] );
        expect( conversionMassApprovalUpdate.transactionIds[3] ).toEqual( expectedParameters[3] );
        expect( conversionMassApprovalUpdate.conversionIds.length ).toBe( 0 );
        expect( underTest.convertConversionIdsFormat ).not.toHaveBeenCalled();
    } );
} );

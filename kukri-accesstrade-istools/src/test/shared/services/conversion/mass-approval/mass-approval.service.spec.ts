import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    conversionConfirmationTimeType,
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
        conditions.selectedConversionConfirmationTimeType = conversionConfirmationTimeType.today;
        conditions.ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', '2020-02-17' );

        spyOn( underTest, 'createConversionMassApprovalUpdate' ).and.returnValue( conversionMassApprovalUpdate );
        spyOn( underTest, 'createMultipleIdsParameter' ).and.stub();
        spyOn( mockApiService, 'putDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.updateConversionStatus( conditions );

        // then
        expect( underTest.createConversionMassApprovalUpdate ).toHaveBeenCalledWith( conditions );
        expect( underTest.createMultipleIdsParameter ).toHaveBeenCalledWith( conditions, conversionMassApprovalUpdate );
        expect( mockApiService.putDataAndExtractResult ).toHaveBeenCalledWith( url, conversionMassApprovalUpdate );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given selectedConversionIdType is conversionId', () => {
        // given
        const conditions = new ConversionMassApprovalConditions();
        conditions.selectedConversionIdType = updateIdType.conversionId;
        conditions.ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', 'TODAY' );
        const conversionIds: number[] = [1, 2, 3];
        const formattedIds: string[] = ['1', '2', '3'];
        spyOn( underTest, 'convertConversionIdsFormat' ).and.returnValue( conversionIds );

        // when
        underTest.createMultipleIdsParameter( conditions, conversionMassApprovalUpdate );

        // then
        expect( underTest.convertConversionIdsFormat ).toHaveBeenCalledWith( formattedIds );
        expect( conversionMassApprovalUpdate.conversionIds.length ).toBe( 3 );
        expect( conversionMassApprovalUpdate.conversionIds ).toEqual( conversionIds );
        expect( conversionMassApprovalUpdate.transactionIds.length ).toBe( 0 );
        expect( conversionMassApprovalUpdate.confirmationDate ).toBeUndefined();
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given selectedConversionIdType is transactionId', () => {
        // given
        const conditions = new ConversionMassApprovalConditions();
        conditions.selectedConversionIdType = updateIdType.transactionId;
        conditions.ids = '1\n2\n3';
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', 'TODAY' );
        const expectedParameters: string[] = ['1', '2', '3'];
        spyOn( underTest, 'convertConversionIdsFormat' ).and.stub();

        // when
        underTest.createMultipleIdsParameter( conditions, conversionMassApprovalUpdate );

        // then
        expect( conversionMassApprovalUpdate.transactionIds.length ).toBe( 3 );
        expect( conversionMassApprovalUpdate.transactionIds[1] ).toEqual( expectedParameters[1] );
        expect( conversionMassApprovalUpdate.transactionIds[2] ).toEqual( expectedParameters[2] );
        expect( conversionMassApprovalUpdate.transactionIds[3] ).toEqual( expectedParameters[3] );
        expect( conversionMassApprovalUpdate.conversionIds.length ).toBe( 0 );
        expect( conversionMassApprovalUpdate.confirmationDate ).toBeUndefined();
        expect( underTest.convertConversionIdsFormat ).not.toHaveBeenCalled();
    } );

    it( 'Method createMultipleIdsParameter SHOULD set confirmation date WHEN selectedConversionConfirmationTimeType is custom', () => {
        // given
        const conditions = new ConversionMassApprovalConditions();
        conditions.ids = "";
        conditions.selectedConfirmationDate = "2019-03-01";
        conditions.selectedConversionConfirmationTimeType = conversionConfirmationTimeType.custom;
        const conversionMassApprovalUpdate = new ConversionMassApprovalUpdate( 1, 'campaign name', 'APPROVED', '2020-02-17' );

        // when
        underTest.createMultipleIdsParameter( conditions, conversionMassApprovalUpdate );

        // then
        expect( conversionMassApprovalUpdate.confirmationDate ).toEqual( "2019-03-01" );
    } );
} );

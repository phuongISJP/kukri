import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    ConversionMassApprovalConditions,
    ConversionService,
    updateIdType,
    LocalizationService
} from '../../../../app';
import { Observable, of } from 'rxjs';

export class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

export class MockLocalizationService {
    localizeMultiple(): void {
    }
}

describe( 'ConversionService Test', () => {
    let underTest: ConversionService;
    const mockApiService = new MockApiService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ConversionService,
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [ConversionService], (
        conversionService: ConversionService ) => {
        underTest = conversionService;
    } ) );

    it( 'Method updateConversionStatus SHOULD send correct conditions WHEN called', () => {
        // given
        const conditions = new ConversionMassApprovalConditions();
        conditions.selectedCampaignId = 1;
        conditions.selectedCampaignName = 'campaign name';
        conditions.selectedConversionStatus = 'APPROVED';
        conditions.selectedConfirmationDate = '2020-02-17';
        conditions.selectedConversionIdType = updateIdType.conversionId;
        conditions.ids = '1\n2\n3';
        const expected = '/v1/staff/conversion/mass-approval?campaignId=1&campaignName=campaign name&status=APPROVED&confirmationDate=2020-02-17';
        spyOn( underTest, 'createMultipleIdsParameter' ).and.stub();
        spyOn( mockApiService, 'getData' ).and.returnValue( of( expected ) );

        // when
        underTest.updateConversionStatus( conditions );

        // then
        expect( underTest.createMultipleIdsParameter ).toHaveBeenCalled();
        expect( mockApiService.getData ).toHaveBeenCalledWith( expected );
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given idType is conversionId', () => {
        // given
        const idType = updateIdType.conversionId;
        const ids = '1\n2\n3';

        const parameters: string[] = [];
        const expectedParameters: string[] = ['conversionIds=1|2|3', 'transactionIds='];

        // when
        underTest.createMultipleIdsParameter( idType, ids, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
    } );

    it( 'Method createMultipleIdsParameter SHOULD create correct parameters WHEN given idType is transactionId', () => {
        // given
        const idType = updateIdType.transactionId;
        const ids = '1\n2\n3';

        const parameters: string[] = [];
        const expectedParameters: string[] = ['transactionIds=1|2|3', 'conversionIds='];

        // when
        underTest.createMultipleIdsParameter( idType, ids, parameters );

        // then
        expect( parameters ).toEqual( expectedParameters );
    } );
} );

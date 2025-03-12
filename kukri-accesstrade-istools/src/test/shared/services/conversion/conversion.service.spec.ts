import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    RegisterConversionWithClickIdConditions,
    ConversionService,
} from '../../../../app';
import { of, Observable, throwError } from 'rxjs';
import { Assert } from 'src/test/assert';

export class MockApiService {
    postFormDataAndExtractResult( path: string, data: any ): Observable<any> {
        return of( path );
    }
    putDataAndGetResponseStatus( path: string, data: any): Observable<any> {
        return null;
    }

    putDataDragDrop( path: string, data: any ): Observable<any> {
        return null;
    }
}

describe( 'ConversionService Test', () => {
    let underTest: ConversionService;
    const mockApiService = new MockApiService();
    const createMockFile = ( fileName: string = 'fileName' ): File => {
        const blob = new Blob( [''], { type: 'text/html' });
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File>blob;
    };

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [ConversionService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [ConversionService], (
            conversionService: ConversionService ) => {
        underTest = conversionService;
    } ) );

    it( 'Method registerConversionsWithClickId SHOULD send correct conditions WHEN called', () => {
        // given
        const url: string = '/v1/staff/conversion/with-click-id';
        const expected: boolean = true;
        const file = createMockFile();
        const conditions = new RegisterConversionWithClickIdConditions();
        conditions.selectedCampaignId = 1;
        conditions.selectedCampaignName = 'campaign name';
        conditions.selectedConfirmationDate = '2020-02-17';
        conditions.selectedCountryCode = 'ID';
        conditions.uploadedFile = file;
        const formData = new FormData();
        formData.append( 'campaignId', conditions.selectedCampaignId.toString() );
        formData.append( 'campaignName', conditions.selectedCampaignName );
        formData.append( 'countryCode', conditions.selectedCountryCode );
        formData.append( 'confirmationDate', conditions.selectedConfirmationDate );
        formData.append( 'file', conditions.uploadedFile );

        spyOn( mockApiService, 'postFormDataAndExtractResult' ).and.returnValue( of( expected ) );

        // when
        let actual = underTest.registerConversionsWithClickId( conditions );

        // then
        expect( mockApiService.postFormDataAndExtractResult ).toHaveBeenCalledWith( url, formData );
        actual.subscribe( value => {
            Assert.assertSame( expected, value );
        } );
    } );

    it( 'Method updateRankSetting SHOULD call correct method WHEN called', () => {
        // given
        spyOn( mockApiService, 'putDataAndGetResponseStatus' ).and.returnValue( of( true ) );

        // when
        underTest.updateRankSetting();

        // then
        expect( mockApiService.putDataAndGetResponseStatus ).toHaveBeenCalledWith( '/v1/staff/conversion/automatic-update-rank-setting/calculate', '' );
    } );

    it('Method updateTotalPrice SHOULD send correct formData WHEN called with valid file', () => {
        // given
        const file: File = new File([''], 'filename', { type: 'text/csv' });
        const formData = new FormData();
        formData.append('file', file);
        spyOn(mockApiService, 'putDataDragDrop').and.returnValue(of(null));

        // when
        const actual = underTest.updateTotalPrice({ uploadedFile: file });

        // then
        expect(mockApiService.putDataDragDrop).toHaveBeenCalledWith('/v1/staff/conversion', formData);
        actual.subscribe(value => {
            expect(value).toBeNull();
        });
    });

    it('Method updateTotalPrice SHOULD handle error WHEN called with invalid file', () => {
        // given
        const file: File = new File([''], 'invalidfile', { type: 'text/csv' });
        spyOn(mockApiService, 'putDataDragDrop').and.returnValue(throwError('Error'));

        // when
        const actual = underTest.updateTotalPrice({ uploadedFile: file });

        // then
        actual.subscribe(
            () => {},
            error => {
                expect(error).toBe('Error');
            }
        );
    });
} );

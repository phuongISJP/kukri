import { inject, TestBed } from '@angular/core/testing';
import {
    ApiService,
    KeywordListPayload, SaveSettingPayload,
    SerpMonitoringService,
    UpdateKeywordListPayload
} from '../../../../app';
import { of } from 'rxjs';


export class MockApiService {
    getData( path: string ) {
        return null;
    }

    postDataAndExtractData( path: string, data: any ) {
        return null;
    }

    putDataAndExtractData( path: string, data: any ) {
        return null;
    }

    deleteData( path: string ) {
        return null;
    }
}

describe( 'SerpMonitoringService Test', () => {
    let underTest: SerpMonitoringService;
    const mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [SerpMonitoringService,
                { provide: ApiService, useValue: mockApiService }]
        } );
    } );

    beforeEach( inject( [SerpMonitoringService], ( serpMonitoringService: SerpMonitoringService ) => {
        underTest = serpMonitoringService;
    } ) );

    it( 'Method getKeywordList SHOULD return correct data WHEN called', () => {
        // given
        const expected = 'data';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.getKeywordList( 'ID' );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/google-keyword-analytics/ID' );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method createKeywordList SHOULD return correct data WHEN called', () => {
        // given
        const payload: KeywordListPayload = new KeywordListPayload(
            'ID',
            'keyword',
            ['keyword1', 'keyword2'],
        );
        const expected = 'data';
        spyOn( mockApiService, 'postDataAndExtractData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.createKeywordList( payload );

        // then
        expect( mockApiService.postDataAndExtractData ).toHaveBeenCalledWith( '/v1/staff/google-keyword-analytics', payload );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method updateKeywordList SHOULD return correct data WHEN called', () => {
        // given
        const id = 1;
        const payload: UpdateKeywordListPayload = new UpdateKeywordListPayload(
            'ID',
            ['keyword1', 'keyword2'],
        );
        const expected = 'data';
        spyOn( mockApiService, 'putDataAndExtractData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.updateKeywordList( id, payload );

        // then
        expect( mockApiService.putDataAndExtractData ).toHaveBeenCalledWith( '/v1/staff/google-keyword-analytics/' + id, payload );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method deleteKeywordList SHOULD return correct data WHEN called', () => {
        // given
        const id = 1;
        const expected = 'data';
        spyOn( mockApiService, 'deleteData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.deleteKeywordList( id );

        // then
        expect( mockApiService.deleteData ).toHaveBeenCalledWith( '/v1/staff/google-keyword-analytics/' + id );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method saveSetting SHOULD return correct data WHEN called', () => {
        // given
        const payload = new SaveSettingPayload(
            'ID',
            'status',
            'city',
            'frequency',
        );
        const expected = 'data';
        spyOn( mockApiService, 'putDataAndExtractData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.saveSetting( payload );

        // then
        expect( mockApiService.putDataAndExtractData ).toHaveBeenCalledWith( '/v1/staff/google-keyword-analytics-setting', payload );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );

    it( 'Method getCities SHOULD return correct data WHEN called', () => {
        // given
        const expected = 'data';
        spyOn( mockApiService, 'getData' ).and.returnValue( of( 'data' ) );

        // when
        const actual = underTest.getCities( 'ID' );

        // then
        expect( mockApiService.getData ).toHaveBeenCalledWith( '/v1/staff/find-cities/ID' );
        actual.subscribe(
            data => {
                expect( data.toString() ).toBe( expected );
            }
        );
    } );
} );

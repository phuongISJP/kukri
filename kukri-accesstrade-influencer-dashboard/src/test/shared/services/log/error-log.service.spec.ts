import 'rxjs/add/operator/map';
import 'rxjs/Rx';
import {
    ApiService,
    ErrorLogService,
    LocalStorageService,
    MomentService
} from '../../../../app/shared/services';
import { inject, TestBed } from '@angular/core/testing';
import { Injector } from '@angular/core';
import { Observable } from 'rxjs/Observable';

export class MockApiService {
}

export class MockInjector {
    get( clazz: any ): any {
        return null;
    }
}

describe( 'Test ErrorLogService: ', () => {

    let underTest: ErrorLogService;
    let mockInjector: MockInjector;
    let mockLocalStorageService: LocalStorageService;
    let mockMomentService: MomentService;
    let mockApiService: MockApiService;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Injector, useValue: new MockInjector() },
                LocalStorageService,
                MomentService,
                { provide: ApiService, useValue: new MockApiService() },
            ]
        });
    });

    beforeEach(
        inject(
            [Injector, LocalStorageService, MomentService, ApiService],
            ( injector: Injector,
                localStorageService: LocalStorageService,
                momentService: MomentService,
                apiService: ApiService ) => {
                mockInjector = injector;
                mockLocalStorageService = localStorageService;
                mockMomentService = momentService;
                mockApiService = apiService;

                underTest = new ErrorLogService( mockInjector, mockLocalStorageService, mockMomentService );
                spyOn( mockInjector, 'get' ).and.returnValue( mockApiService );
                localStorage.clear();
            }) );

    it( 'Method handleErrorLog SHOULD call generateErrorMessage and handleErrorMessages WHEN called', () => {
        // given
        const correlationId = 'correlationId';
        const errorMessage: string = 'error message';
        const generatedMessage: string = 'generated error message';
        spyOn( underTest, 'generateErrorMessage' ).and.returnValue( generatedMessage );
        spyOn( underTest, 'handleErrorMessages' ).and.stub();

        // when
        underTest.handleErrorLog( errorMessage, correlationId );

        // then
        expect( underTest.generateErrorMessage ).toHaveBeenCalledWith( errorMessage, correlationId );
        expect( underTest.handleErrorMessages ).toHaveBeenCalledWith( generatedMessage );
    });

    it( 'Method generateErrorMessage SHOULD return correct error message WHEN given correlation ID', () => {
        // given
        const correlationId = 'correlationId';
        const errorMessage: string = 'error message';
        const currentReadableTime: string = '2019-11-21 12:34:56';
        spyOn( mockMomentService, 'getDateTimeToday' ).and.returnValue( currentReadableTime );
        const currentLocation: string = 'http://current.locate';
        spyOn( underTest, 'getCurrentLocation' ).and.returnValue( currentLocation );
        spyOn( underTest, 'handleErrorMessages' ).and.stub();
        localStorage.setItem( 'accountId', `123` );
        localStorage.setItem( 'accountName', 'gin123' );
        localStorage.setItem( 'errorBackupLog', 'this storage log' );

        const expected: string = `[KUKRI ERROR]
error message
Occurred DateTime: 2019-11-21 12:34:56
Correlation ID: correlationId
Location: http://current.locate
Localstorage:
	accountId: 123
	accountName: gin123`;

        // when
        const actual = underTest.generateErrorMessage( errorMessage, correlationId );

        // then
        expect( actual ).toBe( expected );
    });

    it( 'Method generateErrorMessage SHOULD return correct error message WHEN message have correlation ID', () => {
        // given
        const errorMessage: string = 'error message :: correlationId';
        const currentReadableTime: string = '2019-11-21 12:34:56';
        spyOn( mockMomentService, 'getDateTimeToday' ).and.returnValue( currentReadableTime );
        const currentLocation: string = 'http://current.locate';
        spyOn( underTest, 'getCurrentLocation' ).and.returnValue( currentLocation );
        spyOn( underTest, 'handleErrorMessages' ).and.stub();
        localStorage.setItem( 'accountId', `123` );
        localStorage.setItem( 'accountName', 'gin123' );
        localStorage.setItem( 'errorBackupLog', 'this storage log' );

        const expected: string = `[KUKRI ERROR]
error message
Occurred DateTime: 2019-11-21 12:34:56
Correlation ID: correlationId
Location: http://current.locate
Localstorage:
	accountId: 123
	accountName: gin123`;

        // when
        const actual = underTest.generateErrorMessage( errorMessage );

        // then
        expect( actual ).toBe( expected );
    });

    it( 'Method commitAvailableErrorLog SHOULD not call sendErrorLog and not call cleanBackupStorageErrorLog WHEN the back up error log in storage is empty', () => {
        // given
        const storageMessage: string = '';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.commitAvailableErrorLog();

        // then
        expect( underTest.sendErrorLog ).not.toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
    });

    it( 'Method commitAvailableErrorLog SHOULD call sendErrorLog and call cleanBackupStorageErrorLog WHEN the back up error log in storage is not empty and send log to api successfully', () => {
        // given
        const storageMessage: string = 'storage message';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.of( 'ok' ) );

        // when
        underTest.commitAvailableErrorLog();

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).toHaveBeenCalled();
    });

    it( 'Method commitAvailableErrorLog SHOULD call sendErrorLog and not call cleanBackupStorageErrorLog WHEN the back up error log in storage is not empty but send log to api failed', () => {
        // given
        const storageMessage: string = 'storage message';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.commitAvailableErrorLog();

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
    });

    it( 'Method handleErrorMessages SHOULD not call sendErrorLog and cleanBackupStorageErrorLog and backupErrorLogToStorage WHEN the combined message is empty', () => {
        // given
        const errorMessage: string = 'error message';
        const combinedMessage: string = '';
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessage );
        spyOn( underTest, 'sendErrorLog' ).and.stub();
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).not.toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).not.toHaveBeenCalled();
    });

    it( 'Method handleErrorMessages SHOULD call sendErrorLog and cleanBackupStorageErrorLog WHEN the combined message is not empty and send log to api successfully', () => {
        // given
        const errorMessage: string = 'error message';
        const combinedMessage: string = 'combined message';
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessage );
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.of( 'ok' ) );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).not.toHaveBeenCalled();
    });

    it( 'Method handleErrorMessages SHOULD call sendErrorLog and backupErrorLogToStorage WHEN the combined message is not empty but send log to api failed', () => {
        // given
        const errorMessage: string = 'error message';
        const combinedMessage: string = 'combined message';
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessage );
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).toHaveBeenCalled();
    });

    it( 'Method combineErrorMessages SHOULD return empty message WHEN both input error message and storage error message are empty', () => {
        // given
        const errorMessage: string = '';
        const storageMessage: string = '';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( '' )
    });

    it( 'Method combineErrorMessages SHOULD return correct message WHEN input error message is not empty and storage error message is empty', () => {
        // given
        const errorMessage: string = 'error message';
        const expected: string = 'error message';
        const storageMessage: string = '';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    });

    it( 'Method combineErrorMessages SHOULD return correct message WHEN input error message is empty and storage error message is not empty', () => {
        // given
        const errorMessage: string = '';
        const storageMessage: string = 'storage message';
        const expected: string = 'storage message';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    });

    it( 'Method combineErrorMessages SHOULD return correct combination of message WHEN both input error message and storage error message are not empty', () => {
        // given
        const errorMessage: string = 'error message';
        const storageMessage: string = 'storage message';
        const expected: string = `error message
=====================================================
storage message`;
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    });

    it( 'Method backupErrorLogToStorage SHOULD call setItem with correct key and value WHEN called', () => {
        // given
        const message: string = 'message';
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();

        // when
        underTest.backupErrorLogToStorage( message );

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'errorBackupLog', message );
    });

    it( 'Method cleanBackupStorageErrorLog SHOULD call setItem with correct key with empty value WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();

        // when
        underTest.cleanBackupStorageErrorLog();

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'errorBackupLog', '' );
    });
});

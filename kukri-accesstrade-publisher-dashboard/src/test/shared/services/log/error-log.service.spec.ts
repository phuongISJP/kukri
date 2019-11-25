import 'rxjs/add/operator/map';
import 'rxjs/Rx';
import {
    ApiService,
    ErrorLogService,
    LocalStorageService,
    MomentService
} from '../../../../app/shared/services';
import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { Injector } from "@angular/core";
import { Observable } from "rxjs/Observable";

export class MockApiService {
}

describe( 'Test ApiService: ', () => {

    let underTest: ErrorLogService;
    let mockInjector: Injector;
    let mockLocalStorageService: LocalStorageService;
    let mockMomentService: MomentService;
    let mockApiService = new MockApiService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                Injector,
                LocalStorageService,
                MomentService,
                { provide: ApiService, useValue: mockApiService },
            ]
        } );
    } );

    beforeEach(
        inject(
            [Injector, LocalStorageService, MomentService, ApiService],
            () => {
                mockInjector = Injector.prototype;
                mockLocalStorageService = LocalStorageService.prototype;
                mockMomentService = MomentService.prototype;
                mockApiService = ApiService.prototype;

                underTest = new ErrorLogService( mockInjector, mockLocalStorageService, mockMomentService );
                spyOn( mockInjector, 'get' ).and.returnValue( mockApiService );
                localStorage.clear();
            } ) );

    it( 'Method handleErrorLog SHOULD call generateErrorMessage and handleErrorMessages WHEN called', () => {
        // given
        const errorMessage: string = "error message";
        const generatedMessage: string = "generated error message";
        spyOn( underTest, 'generateErrorMessage' ).and.returnValue( generatedMessage );
        spyOn( underTest, 'handleErrorMessages' ).and.stub();

        // when
        underTest.handleErrorLog( errorMessage );

        // then
        expect( underTest.generateErrorMessage ).toHaveBeenCalledWith( errorMessage );
        expect( underTest.handleErrorMessages ).toHaveBeenCalledWith( generatedMessage );
    } );

    it( 'Method generateErrorMessage SHOULD return correct error message WHEN called', () => {
        // given
        const errorMessage: string = "error message";
        const currentReadableTime: string = "2019-11-21 12:34:56";
        spyOn( mockMomentService, 'getDateTimeToday' ).and.returnValue( currentReadableTime );
        const currentLocation: string = "http://current.locate";
        spyOn( underTest, 'getCurrentLocation' ).and.returnValue( currentLocation );
        spyOn( underTest, 'handleErrorMessages' ).and.stub();
        localStorage.setItem( 'accountId', `123` );
        localStorage.setItem( 'accountName', 'gin123' );
        localStorage.setItem( 'errorBackupLog', 'this storage log' );

        const expected: string = `[KUKRI ERROR]
error message
Occurred DateTime: 2019-11-21 12:34:56
Location: http://current.locate
Localstorage:
	accountId: 123
	accountName: gin123`;

        // when
        const actual = underTest.generateErrorMessage( errorMessage );

        // then
        expect( actual ).toBe( expected );
    } );

    it( 'Method checkAndCommitLogStorageByInterval SHOULD call checkAndCommitLog twice only WHEN multiple call it in a short period of time', <any>fakeAsync( (): void => {
        // given
        spyOn( underTest, 'checkAndCommitLog' ).and.stub();

        // when
        underTest.checkAndCommitLogStorageByInterval();
        underTest.checkAndCommitLogStorageByInterval();
        underTest.checkAndCommitLogStorageByInterval();
        tick( 3001 );
        underTest.checkAndCommitLogStorageByInterval();

        // then
        tick( 3001 );
        expect( underTest.checkAndCommitLog ).toHaveBeenCalledTimes( 2 );
    } ) );

    it( 'Method checkAndCommitLog SHOULD not send sendErrorLogToApi and not call cleanBackupStorageErrorLog WHEN the back up error log in storage is empty', () => {
        // given
        const storageMessage: string = '';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.checkAndCommitLog();

        // then
        expect( underTest.sendErrorLog ).not.toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
    } );

    it( 'Method checkAndCommitLog SHOULD send sendErrorLogToApi and call cleanBackupStorageErrorLog WHEN the back up error log in storage is not empty and send log to api successfully', () => {
        // given
        const storageMessage: string = 'storage message';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.of( 'ok' ) );

        // when
        underTest.checkAndCommitLog();

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).toHaveBeenCalled();
    } );

    it( 'Method checkAndCommitLog SHOULD send sendErrorLogToApi and not call cleanBackupStorageErrorLog WHEN the back up error log in storage is not empty but send log to api failed', () => {
        // given
        const storageMessage: string = 'storage message';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.checkAndCommitLog();

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalledWith( storageMessage );
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
    } );

    it( 'Method handleErrorMessages SHOULD not call sendErrorLogToApi WHEN the combinedMessaged is empty', () => {
        // given
        const errorMessage: string = "error message";
        const combinedMessaged: string = "";
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessaged );
        spyOn( underTest, 'sendErrorLog' ).and.stub();
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).not.toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).not.toHaveBeenCalled();
    } );

    it( 'Method handleErrorMessages SHOULD call sendErrorLogToApi and cleanBackupStorageErrorLog WHEN the combinedMessaged is not empty and send log to api successfully', () => {
        // given
        const errorMessage: string = "error message";
        const combinedMessaged: string = "combined message";
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessaged );
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.of( 'ok' ) );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).not.toHaveBeenCalled();
    } );

    it( 'Method handleErrorMessages SHOULD call sendErrorLogToApi and backupErrorLogToStorage WHEN the combinedMessaged is not empty but send log to api failed', () => {
        // given
        const errorMessage: string = "error message";
        const combinedMessaged: string = "combined message";
        spyOn( underTest, 'combineErrorMessages' ).and.returnValue( combinedMessaged );
        spyOn( underTest, 'sendErrorLog' ).and.returnValue( Observable.throw( new Error() ) );
        spyOn( underTest, 'cleanBackupStorageErrorLog' ).and.stub();
        spyOn( underTest, 'backupErrorLogToStorage' ).and.stub();

        // when
        underTest.handleErrorMessages( errorMessage );

        // then
        expect( underTest.sendErrorLog ).toHaveBeenCalled();
        expect( underTest.cleanBackupStorageErrorLog ).not.toHaveBeenCalled();
        expect( underTest.backupErrorLogToStorage ).toHaveBeenCalled();
    } );

    it( 'Method combineNewErrorMessageAndStorageErrorMessage SHOULD return empty message WHEN both input error message and storage error message are empty', () => {
        // given
        const errorMessage: string = "";
        const storageMessage: string = "";
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( '' )
    } );

    it( 'Method combineNewErrorMessageAndStorageErrorMessage SHOULD return correct message WHEN input error message is not empty and storage error message is empty', () => {
        // given
        const errorMessage: string = "error message";
        const expected: string = "error message";
        const storageMessage: string = "";
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    } );

    it( 'Method combineNewErrorMessageAndStorageErrorMessage SHOULD return correct message WHEN input error message is empty and storage error message is not empty', () => {
        // given
        const errorMessage: string = "";
        const storageMessage: string = "storage message";
        const expected: string = "storage message";
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    } );

    it( 'Method combineNewErrorMessageAndStorageErrorMessage SHOULD return correct correct combination of message WHEN both input error message and storage error message are not empty', () => {
        // given
        const errorMessage: string = "error message";
        const storageMessage: string = "storage message";
        const expected: string = `error message
=====================================================
storage message`;
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( storageMessage );

        // when
        const actual = underTest.combineErrorMessages( errorMessage );

        // then
        expect( actual ).toBe( expected )
    } );

    it( 'Method backupErrorLogToStorage SHOULD call setItem with correct parameters WHEN called', () => {
        // given
        const message: string = 'message';
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();

        // when
        underTest.backupErrorLogToStorage( message );

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'errorBackupLog', message );
    } );

    it( 'Method cleanBackupStorageErrorLog SHOULD call setItem with correct parameters WHEN called', () => {
        // given
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();

        // when
        underTest.cleanBackupStorageErrorLog( );

        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( 'errorBackupLog', '' );
    } );
} );

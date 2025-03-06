import { AlertsService } from '../../../../app';
import { inject, TestBed } from '@angular/core/testing';
import { ToastrService } from 'ngx-toastr';

class MockToastrService {
    show(
        message: string,
        title: string,
        options?: any,
        type?: string
    ) {
    }
}

describe( 'AlertsService Test', () => {
    let underTest: AlertsService;
    const mockToastrService = new MockToastrService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                AlertsService,
                { provide: ToastrService, useValue: mockToastrService }
            ]
        } );
    } );

    beforeEach( inject( [ToastrService], (
        toastrService: ToastrService ) => {
        underTest = new AlertsService( toastrService );
    } ) );

    it( 'Method showError SHOULD return correct data WHEN called', () => {
        // given
        const msg = 'msg';
        const title = 'title';
        const timeOut = 3000;
        spyOn( mockToastrService, 'show' ).and.callThrough();

        // when
        underTest.showError( msg, title, timeOut );

        // then
        expect( mockToastrService.show ).toHaveBeenCalledWith( msg, title, {
            timeOut,
            positionClass: 'toast-top-center',
            toastClass: 'global-toast-error',
        } );
        expect( true ).toBeTruthy();
    } );

    it( 'Method showSuccess SHOULD return correct data WHEN called', () => {
        // given
        const msg = 'msg';
        const title = 'title';
        const timeOut = 3000;
        spyOn( mockToastrService, 'show' ).and.callThrough();

        // when
        underTest.showSuccess( msg, title, timeOut );

        // then
        expect( mockToastrService.show ).toHaveBeenCalledWith( msg, title, {
            timeOut,
            positionClass: 'toast-top-center',
            toastClass: 'global-toast-success',
        } );
        expect( true ).toBeTruthy();
    } );
} );

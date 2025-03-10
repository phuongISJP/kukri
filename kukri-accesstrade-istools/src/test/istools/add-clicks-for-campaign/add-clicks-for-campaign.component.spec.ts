import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { HttpCancelService } from 'src/app/shared/services/common/http-cancel.service';
import { ElementRef } from '@angular/core';
import { AddClicksForCampaignComponent, AlertsService, CampaignService, PermissionService, SharedFunctions } from '../../../app';

class MockCampaignService {
    addClicks(): Observable<any> {
        return of( null );
    }
}

class MockPermissionService {
    hasPermission( params: string ): Observable<any> {
        return of( null );
    }
}

class MockElementRef implements ElementRef {
    nativeElement = { 'value': 'test' };
}

class MockHttpCancelService {
    cancelPendingRequests(): void {
        return;
    }
}

class MockSharedFunctions {
}

class MockAlertsService {
    showSuccess( msg: string ): void {
    }

    showError( msg: string ): void {
    }
}

describe( 'AddClicksForCampaignComponent Test', () => {
    let underTest: AddClicksForCampaignComponent;
    const mockCampaignService = new MockCampaignService();
    const mockPermissionService = new MockPermissionService();
    const mockHttpCancelService = new MockHttpCancelService();
    const mockSharedFunctions = new MockSharedFunctions();
    const mockAlertsService = new MockAlertsService();
    const createMockFile = ( fileName: string = 'fileName' ): File => {
        const blob = new Blob( [''], { type: 'text/csv' } );
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File> blob;
    };

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: HttpCancelService, useValue: mockHttpCancelService },
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, PermissionService, HttpCancelService, AlertsService, SharedFunctions],
        ( campaignService: CampaignService,
          permissionService: PermissionService,
          httpCancelService: HttpCancelService,
          alertService: AlertsService,
          sharedFn: SharedFunctions
        ) => {
            underTest = new AddClicksForCampaignComponent(
                campaignService,
                permissionService,
                httpCancelService,
                alertService,
                sharedFn
            );
            underTest.fileInput = new MockElementRef();
        } ) );

    it( 'Method ngOnInit SHOULD call hasAccess WHEN called', () => {
        // given
        spyOn( underTest, 'hasAccess' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.hasAccess ).toHaveBeenCalled();
    } );

    it( 'Method getFileInfo SHOULD call showError and clearFile WHEN file type is not CSV', () => {
        // given
        const event = [
            {
                name: 'fileName',
                type: 'text/html',
                size: 100
            }
        ];
        spyOn( underTest, 'showError' ).and.stub();
        spyOn( underTest, 'clearFile' ).and.stub();

        // when
        underTest.getFileInfo( event );

        // then
        expect( underTest.showError ).toHaveBeenCalled();
        expect( underTest.clearFile ).toHaveBeenCalled();

    } );

    it( 'Method getFileInfo SHOULD be return correct data WHEN file type is CSV', () => {
        // given
        const event = [
            {
                name: 'fileName',
                type: 'text/csv',
                size: 100
            }
        ];

        // when
        underTest.getFileInfo( event );

        // then
        expect( underTest.progress ).toBe( -1 );
        expect( underTest.file.name ).toBe( 'fileName' );
        expect( underTest.file.size ).toBe( 100 );
    } );

    it( 'Method uploadFile SHOULD upload file and show success message when add click success', () => {
        // given
        const file = createMockFile();
        const event = {
            target: {
                files: [file]
            }
        };
        underTest.file = event.target.files[0];
        spyOn( mockCampaignService, 'addClicks' ).and.returnValue( of( true ) );
        spyOn( underTest, 'showSuccess' ).and.stub();
        spyOn( underTest, 'clearFile' ).and.stub();

        // when
        underTest.uploadFile();

        // then
        expect( mockCampaignService.addClicks ).toHaveBeenCalledWith( underTest.file );
        expect( underTest.showSuccess ).toBeTruthy();
        expect( underTest.clearFile ).toBeTruthy();
    } );

    it( 'Method upload SHOULD be upload file and show error message WHEN add click failed', () => {
        // given
        const file = createMockFile();
        const event = {
            target: {
                files: [file]
            }
        };
        underTest.file = event.target.files[0];
        spyOn( mockCampaignService, 'addClicks' ).and.returnValue( throwError( 'error' ) );
        spyOn( underTest, 'showError' ).and.stub();
        spyOn( underTest, 'clearFile' ).and.stub();

        // when
        underTest.uploadFile();

        // then
        expect( mockCampaignService.addClicks ).toHaveBeenCalledWith( underTest.file );
        expect( underTest.showError ).toHaveBeenCalled();
        expect( underTest.clearFile ).toHaveBeenCalled();
    } );

    it( 'Method clearFile SHOULD work well WHEN called', () => {
        // given
        spyOn( underTest, 'cancelPendingRequests' ).and.stub();

        // when
        underTest.clearFile();

        // then
        expect( underTest.file ).toBeNull();
        expect( underTest.uploading ).toBeFalsy();
        expect( underTest.progress ).toBe( -1 );
        expect( underTest.cancelPendingRequests ).toHaveBeenCalled();
        expect( underTest.fileInput.nativeElement.value ).toBe( '' );
    } );

    it( 'Method showError SHOULD call showError message WHEN called', () => {
        // given
        spyOn( mockAlertsService, 'showError' ).and.stub();

        // when
        underTest.showError( 'error' );

        // then
        expect( mockAlertsService.showError ).toHaveBeenCalledWith( 'error' );
    });

    it( 'Method showSuccess SHOULD call showSuccess message WHEN called', () => {
        // given
        spyOn( mockAlertsService, 'showSuccess' ).and.stub();

        // when
        underTest.showSuccess( 'success' );

        // then
        expect( mockAlertsService.showSuccess ).toHaveBeenCalledWith( 'success' );
    } );

    it( 'Method cancelPendingRequests SHOULD call cancelPendingRequests successfully WHEN called', () => {
        // given
        spyOn( mockHttpCancelService, 'cancelPendingRequests' ).and.stub();

        // when
        underTest.cancelPendingRequests();

        // then
        expect( mockHttpCancelService.cancelPendingRequests ).toHaveBeenCalled();
    } );
} );

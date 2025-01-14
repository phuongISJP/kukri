import {
    DeviceService,
    Notification,
    NotificationDetailsModalComponent,
    NotificationListingComponent,
    NotificationService,
    PagesService
} from '../../../app';
import { inject, TestBed } from '@angular/core/testing';
import { BehaviorSubject, Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';

class MockNotificationService {
    listNotifications(): Observable<Notification[]> {
        return Observable.of( [] );
    }
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockDeviceService {
    isMobile$ = Observable.of( true );
}

describe( 'NotificationListingComponent Test', () => {
    let underTest: NotificationListingComponent;
    const mockNotificationService = new MockNotificationService();
    const mockPagesService = new MockPagesService();
    const mockDialog = jasmine.createSpyObj( 'MatDialog', ['open'] );
    const mockDeviceService = new MockDeviceService();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: PagesService, useValue: mockPagesService },
                { provide: NotificationService, useValue: mockNotificationService },
                { provide: MatDialog, useValue: mockDialog },
                { provide: DeviceService, useValue: mockDeviceService}
            ]
        } );
    } );
    beforeEach( inject( [
            PagesService,
            NotificationService,
            MatDialog,
            DeviceService
        ],
        (
            pagesService: PagesService,
            notificationService: NotificationService,
            dialog: MatDialog,
            deviceService: DeviceService,
        ) => {
            underTest = new NotificationListingComponent(
                pagesService,
                notificationService,
                dialog, deviceService );
            mockPagesService.pageTitle.next( 'Notifications' );
        }
    ) );
    afterEach( () => {
        underTest.isMobileSubscription.unsubscribe();
    } );

    it( 'Method ngOnInit SHOULD call correct other methods WHEN component initialize', () => {
        // given
        spyOn( underTest, 'getNotifications' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getNotifications ).toHaveBeenCalled();
    } );

    it( 'Method getNotifications SHOULD set notifications WHEN called', () => {
        // given
        const mockNotifications = [
            {
                id: 1,
                subject: 'subject',
                description: 'description',
                style: 'DEFAULT',
            },
            {
                id: 2,
                subject: 'subject',
                description: 'description',
                style: 'DEFAULT',
            }
        ] as Notification[];
        spyOn( mockNotificationService, 'listNotifications' ).and.returnValue( Observable.of( mockNotifications ) );

        // when
        underTest.getNotifications();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.notifications).toEqual( mockNotifications );
    } );

    it( 'Method getNotifications SHOULD not set notifications WHEN error occurred', () => {
        // given
        spyOn( mockNotificationService, 'listNotifications' ).and.returnValue( Observable.throw( 'error' ) );

        // when
        underTest.getNotifications();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.notifications ).toEqual( [] );
    } );

    it('Method openModal SHOULD set modalConfig with mobile configuration WHEN window width is less than 768', () => {
        // given
        const mockNotification = { id: 1, subject: 'subject', description: 'description' } as Notification;
        underTest.isMobile = true;
        const expectedModalConfig = {
            data: mockNotification,
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            borderRadius: 0,
        };

        // when
        underTest.openModal(mockNotification);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(NotificationDetailsModalComponent, expectedModalConfig);
    });

    it('Method openModal SHOULD set modalConfig with desktop configuration WHEN window width is greater than or equal to 768', () => {
        // given
        const mockNotification = { id: 1, subject: 'subject', description: 'description' } as Notification;
        underTest.isMobile = false;
        const expectedModalConfig = {
            data: mockNotification,
            width: '50%',
            maxHeight: '60%',
        };

        // when
        underTest.openModal(mockNotification);

        // then
        expect(mockDialog.open).toHaveBeenCalledWith(NotificationDetailsModalComponent, expectedModalConfig);
    });
} );

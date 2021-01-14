import { inject, TestBed } from '@angular/core/testing';
import { NotificationComponent } from "../../../../app/shared/components/";
import {
    NotificationService, LocalStorageService
} from "../../../../app/shared/services";
import {
    Notification
} from "../../../../app/shared/models";
import { notificationStyle, notificationType, localStorageName } from "../../../../app/shared/constants/";
import { Observable } from "rxjs/Observable";

class MockNotificationService {

    insertViewedNotifications(): Observable<number> {
        return Observable.of( 1 )
    }
}

class MockLocalStorageService {

    setBooleanItem(key, value){
    }
}

describe( "NotificationComponent Test", () => {

    let underTest: NotificationComponent;
    const mockNotificationService = new MockNotificationService;
    const mockLocalStorageService = new MockLocalStorageService;

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: NotificationService, useValue: mockNotificationService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [ NotificationService, LocalStorageService ],
        ( notificationService: NotificationService,
            localStorageService: LocalStorageService) => {
            underTest = new NotificationComponent( notificationService, localStorageService );
        } ) );

    it( "Method closeNotifications SHOULD call insertViewedNotifications and emit onCloseNotifications with true WHEN there are notifications has popup once style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications( false );
        const expectedViewedNotificationIds = [2];
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.returnValue( Observable.of( 1 ) );
        spyOn( underTest.onCloseNotifications, 'emit' );
        spyOn( mockLocalStorageService, "setBooleanItem" ).and.stub();

        // when
        underTest.closeNotifications();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isReloaded, false );
        expect( underTest.viewedNotificationIds ).toEqual( expectedViewedNotificationIds );
        expect( underTest.onCloseNotifications.emit ).toHaveBeenCalledWith( true ) ;
    } );

    it( "Method closeNotifications SHOULD not call insertViewedNotifications and emit onCloseNotifications with true WHEN there are no notifications that has popup once style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications( true );
        const expectedViewedNotificationIds = [];
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.stub();
        spyOn( underTest.onCloseNotifications, 'emit' );
        spyOn( mockLocalStorageService, "setBooleanItem" ).and.stub();

        // when
        underTest.closeNotifications();

        // then
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalledWith( localStorageName.isReloaded, false );
        expect( mockLocalStorageService.setBooleanItem ).toHaveBeenCalled();
        expect( underTest.viewedNotificationIds ).toEqual( expectedViewedNotificationIds );
        expect( underTest.onCloseNotifications.emit ).toHaveBeenCalledWith( true );
        expect( mockNotificationService.insertViewedNotifications ).not.toHaveBeenCalled();
    } );

    it( "Method createViewedNotificationIds SHOULD return expected WHEN there is unviewed popup once notifications", () => {
        // given
        underTest.notifications = createNotifications( false );
        const expectedViewedNotificationIds = [2];

        // when
        const actual = underTest.createViewedNotificationIds();

        // then
        expect( actual ).toEqual( expectedViewedNotificationIds );
    } );

    it( "Method createViewedNotificationIds SHOULD return expected WHEN there is no unviewed popup once notifications", () => {
        // given
        underTest.notifications = createNotifications( true );
        const expectedViewedNotificationIds = [];

        // when
        const actual = underTest.createViewedNotificationIds();

        // then
        expect( actual ).toEqual( expectedViewedNotificationIds );
    } );

    function createNotification( id: number,
                style: string,
                description: string,
                type: string,
                isViewed: boolean ) {
        const notification = new Notification();
        notification.style = style;
        notification.id = id;
        notification.description = description;
        notification.type = type;
        notification.isViewed = isViewed;

        return notification;
    }

    function createNotifications(isViewed: boolean): Notification[] {
        const notification1 = createNotification( 1,
                notificationStyle.popup_every_time,
                'description 1',
                notificationType.event,
                isViewed );

        const notification2 = createNotification( 2,
                notificationStyle.popup_onece,
                'description 2',
                notificationType.event,
                isViewed );

        return [notification1, notification2];
    }
} );
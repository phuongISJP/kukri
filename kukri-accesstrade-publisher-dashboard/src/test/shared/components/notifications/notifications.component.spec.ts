import { inject, TestBed } from '@angular/core/testing';
import { NotificationComponent } from "../../../../app/shared/components/";
import {
    NotificationService
} from "../../../../app/shared/services";
import {
    Notification
} from "../../../../app/shared/models";
import { notificationStyle, notificationType } from "../../../../app/shared/constants/";
import { Observable } from "rxjs/Observable";

class MockNotificationService {

    insertViewedNotifications(): Observable<number> {
        return Observable.of( 1 )
    }
}

describe( "NotificationComponent Test", () => {

    let underTest: NotificationComponent;
    let mockNotificationService = new MockNotificationService

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: NotificationService, useValue: mockNotificationService }
            ]
        } );
    } );

    beforeEach( inject( [ NotificationService ],
        ( notificationService: NotificationService ) => {
            underTest = new NotificationComponent( notificationService );
        } ) );

    it( "Method closeNotifications SHOULD call insertViewedNotifications and emit onCloseNotifications with true when called and there are notifications has popup onece style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications(false);
        const expectedViewedNotificationIds = [2];
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.returnValue( Observable.of( 1 ) );
        spyOn(underTest.onCloseNotifications, 'emit');

        // when
        underTest.closeNotifications();

        // then
        expect( underTest.viewedNotificationIds ).toEqual( expectedViewedNotificationIds );
        expect( underTest.onCloseNotifications.emit ).toHaveBeenCalledWith(true);
    } );

    it( "Method closeNotifications SHOULD not call insertViewedNotifications and emit onCloseNotifications with true when called and there are no notifications has popup onece style and haven't view before", () => {
        // given
        underTest.notifications = createNotifications(true);
        const expectedViewedNotificationIds = [];
        spyOn( mockNotificationService, "insertViewedNotifications" ).and.stub();
        spyOn(underTest.onCloseNotifications, 'emit');

        // when
        underTest.closeNotifications();

        // then
        expect( underTest.viewedNotificationIds ).toEqual( expectedViewedNotificationIds );
        expect( underTest.onCloseNotifications.emit ).toHaveBeenCalledWith(true);
        expect( mockNotificationService.insertViewedNotifications ).not.toHaveBeenCalled();
    } );

    function createNotifications(isViewed: boolean): Notification[] {
        const notification1 = new Notification();
        notification1.style = notificationStyle.popup_every_time;
        notification1.id = 1;
        notification1.description = 'description 1';
        notification1.type = notificationType.event;
        notification1.isViewed = false;

        const notification2 = new Notification();
        notification2.style = notificationStyle.popup_onece;
        notification2.id = 2;
        notification2.description = 'description 2';
        notification2.type = notificationType.event;
        notification2.isViewed = isViewed;

        return [notification1, notification2];
    }
} );
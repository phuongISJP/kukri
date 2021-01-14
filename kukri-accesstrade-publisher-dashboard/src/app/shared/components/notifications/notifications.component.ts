import { Component, Input, Output, EventEmitter, ViewEncapsulation, AfterViewInit  } from "@angular/core";
import {
    Notification,
} from "../../../shared/models";
import {
    NotificationService
} from "../../../shared/services";
import {
    notificationStyle,
} from '../../../shared/constants';
import * as $ from "jquery";

@Component({
    selector: "notifications",
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [NotificationService]
})

export class NotificationComponent implements AfterViewInit {
    @Output() onCloseNotifications = new EventEmitter<any>();
    @Input() notifications: Notification[];
    @Input() activePopupNotificationId: number = 0;
    viewedNotificationIds: number[];

    constructor( private notificationService: NotificationService ) {}

    closeNotifications() {
        this.viewedNotificationIds = this.createViewedNotificationIds();
        if ( this.viewedNotificationIds.length > 0 ) {
            this.notificationService.insertViewedNotifications( this.viewedNotificationIds ).subscribe( res => {
                this.onCloseNotifications.emit( true );
            } )
        } else {
            this.onCloseNotifications.emit( true );
        }
    }

    createViewedNotificationIds() {
        return this.notifications.filter( notification => {
            return !notification.isViewed && notification.style == notificationStyle.popup_onece;
        } ).map( notification => {
            return notification.id;
        } )
    }

    ngAfterViewInit() {
        window.setInterval(function() {
            $("#nextButton").last().click()
        }, 5000)
    }
}
import {Component, EventEmitter, Inject, Input, OnInit, Output} from "@angular/core";
import {
    Notification,
} from "../../../shared/models";
import {
    NotificationService, LocalStorageService
} from "../../../shared/services";
import {
    notificationStyle, localStorageName
} from '../../../shared/constants';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material";

@Component({
    selector: "notifications",
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.css'],
    providers: [NotificationService, LocalStorageService]
})

export class NotificationComponent {
    @Output() onCloseNotifications = new EventEmitter<any>();
    @Input() notifications: Notification[];
    @Input() selectedNotification: number = 0;
    viewedNotificationIds: number[];

    constructor(private notificationService: NotificationService) {
    }

    closeNotifications() {
        this.viewedNotificationIds = this.createViewedNotificationIds();
        if (this.viewedNotificationIds.length > 0) {
            this.notificationService.insertViewedNotifications(this.viewedNotificationIds).subscribe(res => {
                this.onCloseNotifications.emit(true);
            })
        } else {
            this.onCloseNotifications.emit(true);
        }

    }

    createViewedNotificationIds() {
        return this.notifications.filter(notification => {
            return !notification.isViewed && notification.style == notificationStyle.popup_onece;
        }).map(notification => {
            return notification.id;
        })
    }
}
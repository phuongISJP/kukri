import { Component, ViewEncapsulation, Inject } from "@angular/core";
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
    encapsulation: ViewEncapsulation.None,
    providers: [NotificationService, LocalStorageService]
})

export class NotificationComponent{
    notifications: Notification[];
    activePopupNotificationId: number = 0;
    viewedNotificationIds: number[];

    constructor( private notificationService: NotificationService,
        private localStorageService: LocalStorageService,
        @Inject(MAT_DIALOG_DATA) public data: any) {
        this.notifications = data.notifications;
        this.activePopupNotificationId = data.activePopupNotificationId;
    }
}
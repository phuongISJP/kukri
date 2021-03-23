import { Component, ViewEncapsulation, Inject, OnInit } from "@angular/core";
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

export class NotificationComponent implements OnInit {
    notifications: Notification[];
    activePopupNotificationId: number = 0;
    viewedNotificationIds: number[];
    dataInterval: string = "6000";

    constructor( private notificationService: NotificationService,
        private localStorageService: LocalStorageService,
        @Inject(MAT_DIALOG_DATA) public data: any) {
        this.notifications = data.notifications;
        this.activePopupNotificationId = data.activePopupNotificationId;
    }

    ngOnInit() {
        this.notifications.forEach( notification => {
            const descriptionElement = document.createElement("div");
            descriptionElement.innerHTML = notification.description;
            if ( descriptionElement.getElementsByTagName("iframe").length > 0 ) {
                this.dataInterval = "false";
                return;
            }
        })
    }
}
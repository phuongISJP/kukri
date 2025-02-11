import { Component, Inject, OnInit } from "@angular/core";
import { Notification, } from "../../models";
import { LocalStorageService, NotificationService } from "../../services";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
    selector: "notifications",
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.css'],
    providers: [NotificationService, LocalStorageService]
})

export class NotificationComponent implements OnInit {
    notifications: Notification[];
    activePopupNotificationId: number = 0;
    dataInterval: string = "6000";

    constructor( private notificationService: NotificationService,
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

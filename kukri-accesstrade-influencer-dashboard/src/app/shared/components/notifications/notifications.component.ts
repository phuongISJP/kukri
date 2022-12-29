import {Component, EventEmitter, Inject, Input, OnInit, Output} from '@angular/core';
import {
    Notification,
} from '../../models';
import {
    NotificationService, LocalStorageService
} from '../../services';
import {
    notificationStyle, localStorageName
} from '../../constants';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';

@Component({
    selector: 'app-notifications',
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.css'],
    providers: [NotificationService, LocalStorageService]
})

export class NotificationComponent {
    @Output() onCloseNotifications = new EventEmitter<any>();
    @Input() notifications: Notification[];
    @Input() selectedNotification = 0;
    viewedNotificationIds: number[];
    activePopupNotificationId: number;
    dataInterval: any;
    images = [944, 1011, 984].map((n) => `https://picsum.photos/id/${n}/900/500`);

    constructor(
        private localStorageService: LocalStorageService,
        public dialogRef: MatDialogRef<NotificationComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Notification[],
        private notificationService: NotificationService) {
    }
    closeNotifications() {
        this.viewedNotificationIds = this.createViewedNotificationIds();
        if (this.viewedNotificationIds.length > 0) {
            this.notificationService.insertViewedNotifications(this.viewedNotificationIds).subscribe(res => {
                this.onCloseNotifications.emit(true);
            });
        } else {
            this.onCloseNotifications.emit(true);
        }
    }
    createViewedNotificationIds() {
        return this.notifications.filter(notification => {
            return !notification.isViewed && notification.style === notificationStyle.popup_onece;
        }).map(notification => {
            return notification.id;
        });
    }
    onNoClick() {
        this.dialogRef.close();
    }

    ngOnInit() {
        console.log('NotificationComponent', this.data);
    }
}

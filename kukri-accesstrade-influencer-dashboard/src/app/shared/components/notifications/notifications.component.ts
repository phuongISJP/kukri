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
    styleUrls: ['./notifications.component.scss'],
    providers: [NotificationService, LocalStorageService]
})

export class NotificationComponent {
    viewedNotificationIds: number[];
    activePopupNotificationId: number;
    notifications: Notification[];

    constructor(
        private localStorageService: LocalStorageService,
        public dialogRef: MatDialogRef<NotificationComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any,
        private notificationService: NotificationService) {
        this.notifications = this.data;
    }

    viewedKey = 'viewedNotifications';
    
    storageViewed(ids : number[]) {
        this.localStorageService.setItem(this.viewedKey, JSON.stringify(ids));
    }

    createViewedNotificationIds() {
        return this.notifications.filter(notification => {
            return !notification.isViewed && ((notification.style === notificationStyle.popup_onece || notification.style === notificationStyle.carousel_popup_onece));
        }).map(notification => {
            return notification.id;
        });
    }

    onClose() {
        this.viewedNotificationIds = this.createViewedNotificationIds();
        console.log('viewedNotificationIds', this.viewedNotificationIds);
        this.storageViewed(this.viewedNotificationIds);
        if ( this.viewedNotificationIds.length > 0 ) {

            this.notificationService.insertViewedNotifications( this.viewedNotificationIds ).subscribe( res => {
            },
                err => {
                    alert(err.error.errorMessage);
                })
        } else {
            this.storageViewed(this.viewedNotificationIds);
        }
        this.dialogRef.close(this.viewedNotificationIds);
    }

    ngOnInit() {}
}

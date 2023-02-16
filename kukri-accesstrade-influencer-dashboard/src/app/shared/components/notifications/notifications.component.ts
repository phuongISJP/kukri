import {Component, Input, OnChanges, ViewChild} from '@angular/core';
import {Notification,} from '../../models';
import {LocalStorageService, NotificationService} from '../../services';
import {localStorageName, notificationStyle} from '../../constants';
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";

@Component({
    selector: 'app-notifications',
    templateUrl: 'notifications.component.html',
    styleUrls: ['./notifications.component.scss'],
    providers: [LocalStorageService],
})

export class NotificationComponent implements OnChanges {
    @ViewChild('content', {static: false}) content: NotificationComponent;
    @Input() openModal: boolean;
    @Input() modalData: Notification[];
    viewedNotificationIds: number[];
    notifications: Notification[];

    constructor(
        private localStorageService: LocalStorageService,
        private notificationService: NotificationService,
        private modalService: NgbModal
    ) {

    }

    viewedKey = 'viewedNotifications';

    storageViewed(ids: number[]) {
        this.localStorageService.setItem(this.viewedKey, JSON.stringify(ids));
    }

    createViewedNotificationIds() {
        return this.notifications.filter(notification => {
            return !notification.isViewed && notification.style === notificationStyle.carousel_popup_onece;
        }).map(notification => {
            return notification.id;
        });
    }

    onClose() {
        this.localStorageService.setBooleanItem(localStorageName.isReloaded, false);
        this.viewedNotificationIds = this.createViewedNotificationIds();
        this.storageViewed(this.viewedNotificationIds);
        if (this.viewedNotificationIds.length > 0) {
            this.notificationService.insertViewedNotifications(this.viewedNotificationIds).subscribe(res => {
                },
                err => {
                    alert(err.error.errorMessage);
                })
        } else {
            this.storageViewed(this.viewedNotificationIds);
        }
    }

    ngOnChanges() {
        this.notifications = this.modalData;
        if (this.openModal && this.notifications.length > 0) {
            this.modalService.open(this.content, {centered: true, backdrop: 'static'})
                .result.then(() => this.onClose(), () => this.onClose());
        }
    }


}

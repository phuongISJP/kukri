import { Component, OnInit } from '@angular/core';
import {
    Notification,
    NotificationDetailsModalComponent,
    NotificationService, notificationStyle,
    PagesService
} from '../../shared';
import { MatDialog } from '@angular/material/dialog';

@Component( {
    selector: 'app-notifications-listing',
    templateUrl: './notification-listing.component.html',
    styleUrls: ['./notification-listing.component.scss']
} )
export class NotificationListingComponent implements OnInit {
    isLoading: boolean;
    notifications: Notification[] = [];

    constructor(
        private pagesService: PagesService,
        private notificationService: NotificationService,
        private dialog: MatDialog,
    ) {
        this.pagesService.pageTitle.next( 'Notifications' );
    }

    ngOnInit() {
        this.getNotifications();
    }

    getNotifications() {
        this.isLoading = true;
        this.notificationService.listNotifications().subscribe( {
            next: ( data ) => {
                this.isLoading = false;
                this.notifications = data.filter( notification => !notification.style.startsWith( notificationStyle.carousel ) );
            },
            error: ( error ) => {
                this.isLoading = false;
            }
        } );
    }

    openModal(notification: Notification) {
        const isMobile = window.innerWidth < 768;
        const modalConfig = {
            data: notification,
            width: '50%',
            maxHeight: '60%',
            ...(isMobile && {
                width: '100%',
                height: '100%',
                maxWidth: '100%',
                maxHeight: '100%',
                borderRadius: 0,
            })
        };
        this.dialog.open(NotificationDetailsModalComponent, modalConfig);
    }
}

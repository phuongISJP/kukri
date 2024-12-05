import { Component, OnInit } from '@angular/core';
import {
    DeviceService,
    Notification,
    NotificationDetailsModalComponent,
    NotificationService, notificationStyle,
    PagesService
} from '../../shared';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs/Subscription';

@Component( {
    selector: 'app-notifications-listing',
    templateUrl: './notification-listing.component.html',
    styleUrls: ['./notification-listing.component.scss']
} )
export class NotificationListingComponent implements OnInit {
    isLoading: boolean;
    notifications: Notification[] = [];
    isMobileSubscription: Subscription;
    isMobile: boolean;

    constructor(
        private pagesService: PagesService,
        private notificationService: NotificationService,
        private dialog: MatDialog,
        private deviceService: DeviceService,
    ) {
        this.pagesService.pageTitle.next( 'Notifications' );
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => this.isMobile = isMobile );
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
        const modalConfig = {
            data: notification,
            width: '50%',
            maxHeight: '60%',
            ...(this.isMobile && {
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

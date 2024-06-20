import { Component, OnInit } from '@angular/core';
import { NotificationService, PagesService } from '../../shared';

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
        private notificationService: NotificationService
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
                console.log( data );
            },
            error: ( error ) => {
                this.isLoading = false;
                console.log( error );
            }
        } );
    }
}

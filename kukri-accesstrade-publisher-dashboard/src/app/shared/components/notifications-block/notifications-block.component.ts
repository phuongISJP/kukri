import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Notification } from '../../models';
import { MatDialog } from "@angular/material/dialog";
import {
    NotificationDetailsModalComponent
} from '../notification-details-modal/notification-details-modal.component';

@Component( {
    selector: 'notifications-block',
    templateUrl: 'notifications-block.component.html',
    styleUrls: ['./notifications-block.component.scss']
} )
export class NotificationsBlockComponent implements OnChanges {
    @Input() notifications: Notification[] = [];
    @Input() pageSize = 1;
    totalPages = 1;
    currentPage = 1;
    itemGroups: Notification[][] = [];
    currentPageItems: Notification[] = [];
    noImagePath = 'assets/images/default-img.svg';


    constructor(
        private dialog: MatDialog,
    ) {
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( changes.notifications && changes.notifications.currentValue ) {
            this.notifications = changes.notifications.currentValue;
            this.splitArrayIntoPages();
        }
    }

    splitArrayIntoPages() {
        this.itemGroups = [];
        if ( this.notifications && this.notifications.length > 0 ) {
            this.notifications.forEach( ( item, index ) => {
                const pageIndex = Math.floor( index / this.pageSize );
                if ( !this.itemGroups[pageIndex] ) {
                    this.itemGroups[pageIndex] = [];
                }
                this.itemGroups[pageIndex].push( item );
            } );
            this.currentPageItems = this.itemGroups[0];
            this.totalPages = this.itemGroups.length;
        }
    }

    onPageChange( $event: number ) {
        this.currentPageItems = this.itemGroups[$event];
    }

    openModal( notification: Notification ) {
        this.dialog.open( NotificationDetailsModalComponent, {
            data: notification,
        } );
    }
}

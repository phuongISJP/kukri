import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Notification } from '../../models';
import { notificationStyle, notificationType } from '../../constants';

@Component( {
    selector: 'notifications-block',
    templateUrl: 'notifications-block.component.html',
    styleUrls: ['./notifications-block.component.scss']
} )
export class NotificationsBlockComponent implements OnChanges {
    @Input() notifications: Notification[] = [];
    @Input() pageSize = 1;
    totalPages = 1;
    currentPage: number = 1;
    itemGroups: Notification[][] = [];
    currentPageItems: Notification[] = [];
    protected readonly notificationStyle = notificationStyle;
    protected readonly notificationType = notificationType;


    constructor() {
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
            console.log( this.itemGroups );
        }
    }

    openNotifications( id: number ) {

    }

    onPageChange( $event: number ) {
        this.currentPageItems = this.itemGroups[$event];
    }
}

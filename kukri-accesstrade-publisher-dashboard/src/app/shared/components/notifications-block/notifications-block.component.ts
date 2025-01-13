import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Notification } from '../../models';
import { MatDialog } from '@angular/material/dialog';
import {
    NotificationDetailsModalComponent
} from '../notification-details-modal/notification-details-modal.component';
import { Subscription } from 'rxjs/Subscription';
import { DeviceService } from '../../services';

@Component( {
    selector: 'notifications-block',
    templateUrl: 'notifications-block.component.html',
    styleUrls: ['./notifications-block.component.scss']
} )
export class NotificationsBlockComponent implements OnChanges, OnDestroy {
    @Input() notifications: Notification[] = [];
    @Input() pageSize = 1;
    @Input() maxPages = 3;
    totalPages = 1;
    currentPage = 1;
    itemGroups: Notification[][] = [];
    currentPageItems: Notification[] = [];
    noImagePath = 'assets/images/default-img.svg';
    isShowSeeAll = false;
    isMobile = window.innerWidth < 768;
    isMobileSubscription: Subscription;


    constructor(
        private dialog: MatDialog,
        private deviceService: DeviceService,
    ) {
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
            this.isMobile = isMobile;
        })
    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( changes.notifications && changes.notifications.currentValue ) {
            this.notifications = changes.notifications.currentValue;
            this.splitArrayIntoPages();
        }
    }

    ngOnDestroy() {
        if (this.isMobileSubscription) {
            this.isMobileSubscription.unsubscribe();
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
            this.totalPages = this.itemGroups.length > this.maxPages ? this.maxPages : this.itemGroups.length;
            this.isShowSeeAll = this.itemGroups.length > this.maxPages;
        }
    }

    onPageChange( $event: number ) {
        this.currentPageItems = this.itemGroups[$event];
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

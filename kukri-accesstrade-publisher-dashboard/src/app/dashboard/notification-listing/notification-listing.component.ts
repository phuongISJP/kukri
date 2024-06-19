import { Component, OnInit } from '@angular/core';
import { PagesService } from '../../shared';

@Component ({
    selector: 'app-notifications-listing',
    templateUrl: './notification-listing.component.html',
    styleUrls: ['./notification-listing.component.scss']
    })
export class NotificationListingComponent implements OnInit {
    constructor(
        private pagesService: PagesService,
    ) {
        this.pagesService.pageTitle.next('Notifications');
    }

    ngOnInit() {}
}

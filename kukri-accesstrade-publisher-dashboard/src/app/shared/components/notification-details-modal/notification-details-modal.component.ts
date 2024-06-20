import { Component, Inject, OnInit } from "@angular/core";
import { LocalStorageService, NotificationService } from "../../services";
import { MAT_DIALOG_DATA } from '@angular/material';
import { Notification } from "../../models";
import { MatDialog } from "@angular/material/dialog";

@Component( {
    selector: "notification-details-modal",
    templateUrl: 'notification-details-modal.component.html',
    styleUrls: ['./notification-details-modal.component.css'],
    providers: [NotificationService, LocalStorageService]
} )

export class NotificationDetailsModalComponent implements OnInit {
    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: Notification,
        private dialog: MatDialog
    ) {
    }

    ngOnInit() {
    }

    close() {
        this.dialog.closeAll();
    }
}

import {
    AfterViewChecked,
    AfterViewInit,
    Component,
    ElementRef,
    HostListener,
    Inject,
    ViewChild
} from '@angular/core';
import { LocalStorageService, NotificationService } from '../../services';
import { MAT_DIALOG_DATA } from '@angular/material';
import { Notification } from '../../models';
import { MatDialog } from '@angular/material/dialog';

@Component( {
    selector: "notification-details-modal",
    templateUrl: 'notification-details-modal.component.html',
    styleUrls: ['./notification-details-modal.component.scss'],
    providers: [NotificationService, LocalStorageService]
} )

export class NotificationDetailsModalComponent implements AfterViewInit {
    @ViewChild( 'wrapper', { static: true } ) wrapper: ElementRef;
    @ViewChild( 'header', { static: true } ) header: ElementRef;
    @ViewChild( 'detail', { static: true } ) detail: ElementRef;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: Notification,
        private dialog: MatDialog
    ) {
    }

    ngAfterViewInit() {
        this.calculateHeight();
    }

    calculateHeight() {
        const headerElement = this.header.nativeElement;
        const detailElement = this.detail.nativeElement;
        const wrapperElement = this.wrapper.nativeElement;
        if ( headerElement && detailElement && wrapperElement) {
            const contentHeight = wrapperElement.clientHeight - headerElement.clientHeight;
            if ( detailElement.clientHeight > contentHeight ) {
                detailElement.style.height = `${contentHeight}px`;
            }
        }
    }
}

import {
    AfterViewChecked,
    Component,
    ElementRef,
    Inject,
    ViewChild
} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material';
import { Notification } from '../../models';

@Component( {
    selector: "notification-details-modal",
    templateUrl: 'notification-details-modal.component.html',
    styleUrls: ['./notification-details-modal.component.scss'],
} )

export class NotificationDetailsModalComponent implements AfterViewChecked {
    @ViewChild( 'wrapper', { static: true } ) wrapper: ElementRef;
    @ViewChild( 'header', { static: true } ) header: ElementRef;
    @ViewChild( 'detail', { static: true } ) detail: ElementRef;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: Notification,
    ) {
    }

    ngAfterViewChecked() {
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

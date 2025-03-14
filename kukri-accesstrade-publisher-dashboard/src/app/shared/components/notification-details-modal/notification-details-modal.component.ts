import {
    AfterViewChecked,
    Component,
    ElementRef,
    Inject,
    OnDestroy,
    OnInit,
    ViewChild
} from '@angular/core';
import { Notification } from '../../models';
import { DeviceService } from "../../services";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Subscription } from "rxjs";

@Component( {
    selector: "notification-details-modal",
    templateUrl: 'notification-details-modal.component.html',
    styleUrls: ['./notification-details-modal.component.scss'],
} )

export class NotificationDetailsModalComponent implements OnInit, AfterViewChecked, OnDestroy {
    @ViewChild( 'wrapper', { static: true } ) wrapper: ElementRef;
    @ViewChild( 'header', { static: true } ) header: ElementRef;
    @ViewChild( 'detail', { static: true } ) detail: ElementRef;

    isMobileSubscription: Subscription
    isMobile = false;

    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: Notification,
        private readonly deviceService: DeviceService
    ) {
    }

    ngOnInit() {
        this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {this.isMobile = isMobile});
    }

    ngAfterViewChecked() {
        this.calculateHeight();
    }

    ngOnDestroy() {
        if (this.isMobileSubscription) {
            this.isMobileSubscription.unsubscribe();
        }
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

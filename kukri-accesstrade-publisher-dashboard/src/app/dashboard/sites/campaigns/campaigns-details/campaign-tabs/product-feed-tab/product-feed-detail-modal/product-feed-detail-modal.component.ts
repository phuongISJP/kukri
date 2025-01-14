import {Component, Inject, OnInit} from '@angular/core';
import {AlertsService, LocalizationService, longDateFormat, ProductFeed} from '../../../../../../../shared';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
    selector: 'app-product-feed-detail-modal',
    templateUrl: './product-feed-detail-modal.component.html',
    styleUrls: ['./product-feed-detail-modal.component.scss']
})
export class ProductFeedDetailModalComponent implements OnInit {
    isMobile = false;
    protected readonly longDateFormat = longDateFormat;
    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: ProductFeed,
        private alertService: AlertsService,
        private localizationService: LocalizationService
    ) {
    }

    ngOnInit(): void {
        this.isMobile = window.innerWidth < 768;
    }

    onCopyLink(isCopied: boolean) {
        if (!isCopied) { return; }
        this.alertService.showSuccessSimple(this.localizationService.localize('Link copied'));
    }

    download(url: string) {
        window.open(url, '_blank');
    }
}

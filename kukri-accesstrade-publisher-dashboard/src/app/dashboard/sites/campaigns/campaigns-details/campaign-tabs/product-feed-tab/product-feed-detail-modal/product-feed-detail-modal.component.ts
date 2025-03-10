import {Component, Inject, OnInit} from '@angular/core';
import {AlertsService, LocalizationService, longDateFormat, ProductFeed} from '../../../../../../../shared';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Clipboard } from "@angular/cdk/clipboard";
import { DomSanitizer } from "@angular/platform-browser";

@Component({
    selector: 'app-product-feed-detail-modal',
    templateUrl: './product-feed-detail-modal.component.html',
    styleUrls: ['./product-feed-detail-modal.component.scss']
})
export class ProductFeedDetailModalComponent implements OnInit {
    isMobile = false;
    safeDescription: any;
    protected readonly longDateFormat = longDateFormat;
    constructor(
        @Inject( MAT_DIALOG_DATA ) public data: ProductFeed,
        private alertService: AlertsService,
        private localizationService: LocalizationService,
        private clipboard: Clipboard,
        private sanitizer: DomSanitizer
    ) {
    }

    ngOnInit(): void {
        this.isMobile = window.innerWidth < 768;
        if (this.data && this.data.description) {
            this.safeDescription = this.sanitizer.bypassSecurityTrustHtml(this.data.description);
        }
    }

    onCopyLink() {
        this.clipboard.copy(this.data.baseUrl)
        this.alertService.showSuccessSimple(this.localizationService.localize('Link copied'));
    }

    download(url: string) {
        window.open(url, '_blank');
    }
}

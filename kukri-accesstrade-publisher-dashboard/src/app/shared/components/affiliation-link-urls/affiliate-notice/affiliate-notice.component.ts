import { Component, Input } from '@angular/core';

@Component( {
    selector: 'affiliate-notice',
    templateUrl: 'affiliate-notice.component.html',
    styleUrls: ['./affiliate-notice.component.scss']
} )
export class AffiliateNoticeComponent {
    @Input() className: string;
    @Input() notice: string;
    isVisible = true;
    constructor() {
    }

    close() {
        this.isVisible = false;
    }
}

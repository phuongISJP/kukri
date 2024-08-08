import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NoticeType } from "../../models/at-notice/at-nottice.model";

@Component( {
    selector: 'at-notice',
    templateUrl: 'at-notice.component.html',
    styleUrls: ['./at-notice.component.scss']
} )

export class AtNoticeComponent implements OnChanges {
    @Input() className: string;
    @Input() title: string;
    @Input() notice: string;
    @Input() hideIcon = false;
    @Input() hideCloseIcon = false;
    @Input() type: NoticeType = NoticeType.INFO;
    @Input() alertSwitch: boolean;
    @Input() timeOut: number = 3000;
    isVisible = true;
    iconType = {
        [NoticeType.INFO]: 'info',
        [NoticeType.SUCCESS]: 'check_circle',
        [NoticeType.WARNING]: 'warning',
        [NoticeType.ERROR]: 'error',
    };

    constructor() {

    }

    ngOnChanges( changes: SimpleChanges ) {
        if ( changes.className && changes.className.currentValue ) {
            this.className = changes.className.currentValue;
        }
        if ( changes.notice && changes.notice.currentValue ) {
            this.notice = changes.notice.currentValue;
        }
        if ( changes.type && changes.type.currentValue ) {
            this.type = changes.type.currentValue;
        }
        if ( changes.title && changes.title.currentValue ) {
            this.title = changes.title.currentValue;
        }
        if ( changes.alertSwitch && changes.alertSwitch.currentValue !== changes.alertSwitch.previousValue ) {
            console.log( changes.alertSwitch.currentValue );
            this.isVisible = true;
            setTimeout( () => {
                this.close();
            }, this.timeOut );
        }
    }

    close() {
        this.isVisible = false;
    }
}

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Clipboard } from "@angular/cdk/clipboard";

@Component({
    selector: 'other-link',
    templateUrl: 'other-link.component.html',
    styleUrls: ['../affiliation-link-urls.component.scss']
})
export class OtherLinkComponent implements OnInit {
    @Input() linkTitle: string;
    @Input() link: string;
    @Input() breakLine = true;
    @Input() className: string;
    @Output() copyLink: EventEmitter<any> = new EventEmitter<any>();
    constructor(
        private clipboard: Clipboard
    ) {
    }

    ngOnInit(): void {
    }

    onCopyLink() {
        this.clipboard.copy(this.link)
        this.copyLink.emit(this.link);
    }
}

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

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
    constructor() {
    }

    ngOnInit(): void {
    }

    onCopyLink() {
        this.copyLink.emit(this.link);
    }
}

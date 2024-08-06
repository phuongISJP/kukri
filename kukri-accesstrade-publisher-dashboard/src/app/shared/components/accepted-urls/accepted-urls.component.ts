import { Component, Input, OnInit } from '@angular/core';
import { AcceptedUrls } from '../../models';

@Component( {
    selector: 'accepted-urls',
    templateUrl: 'accepted-urls.component.html',
    styleUrls: ['./accepted-urls.component.scss']
} )
export class AcceptedUrlsComponent implements OnInit {
    @Input( ) acceptedUrls: AcceptedUrls;

    constructor() {
    }

    ngOnInit() {
    }

}

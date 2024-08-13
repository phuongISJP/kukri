import {Component, Inject, OnInit} from '@angular/core';
import {CustomCreative} from '../../models';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";

@Component( {
    selector: 'app-creative-links-popup',
    templateUrl: './creative-links-popup.component.html',
    styleUrls: ['./creative-links-popup.component.scss']
} )

export class CreativeLinksPopupComponent implements OnInit {

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: CustomCreative,
    ) {
    }

    ngOnInit() {
    }

}

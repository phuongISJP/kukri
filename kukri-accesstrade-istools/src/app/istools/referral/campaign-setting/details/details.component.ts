import { Component, OnInit } from '@angular/core';
import { CampaignSettingBaseComponent } from "../campaign-setting.base.component";
import { ActivatedRoute } from "@angular/router";

@Component( {
    selector: 'app-details',
    templateUrl: './details.component.html'
} )
export class DetailsComponent extends CampaignSettingBaseComponent implements OnInit {

    constructor( protected activatedRoute: ActivatedRoute ) {
        super( activatedRoute );
        this.isDetailsPage = true;
    }

    ngOnInit() {
        super.ngOnInit();
    }
}

import { Component, OnInit } from '@angular/core';
import { slider } from "../../shared/animations/route-transition.animation";

@Component( {
    selector: 'app-campaign',
    templateUrl: './campaign.component.html',
    styleUrls: ['./campaign.component.css'],
    animations: [slider]
} )
export class CampaignComponent implements OnInit {

    constructor() {
    }

    ngOnInit() {
    }

}

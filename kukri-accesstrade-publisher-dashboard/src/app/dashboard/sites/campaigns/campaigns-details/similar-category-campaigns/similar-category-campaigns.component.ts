import { Component, OnInit } from '@angular/core';
import { Campaign } from '../../../../../shared/models';
import { Item } from 'src/app';
import { Router } from '@angular/router'

@Component( {
    selector: 'app-similar-category-campaigns',
    templateUrl: './similar-category-campaigns.component.html',
    styleUrls: ['./similar-category-campaigns.component.css']
})
export class SimilarCategoryCampaignsComponent implements OnInit {

    similarCategoryCampaigs: Campaign[];
    noImagePath = 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/d34ab169b70c9dcd35e62896010cd9ff/logo_20211013075302.png';
    constructor( private router: Router ) { }

    ngOnInit() {
        this.similarCategoryCampaigs = this.createTestCampaignsBy( 5 )
    }

    createTestCampaignsBy( total: number ): Campaign[] {
        var testDataCampaigns = [];
        for ( var i = 0; i < total; i++ ) {
            let testCampaign: Campaign = new Campaign( Math.random(), 'GSC Asset: Asakan Place Srinakrin BTS Grammy Award' );
            testCampaign.imageUrl = 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/443cb001c138b2561a0d90720d6ce111/logo_20190906083528.png';
            testDataCampaigns.push( testCampaign )
        }
        return testDataCampaigns;
    }

    redirectToAvailableCampaings() {
        this.router.navigate( ['dashboard/sites/campaigns/listing', 'Available'] );
    }
}

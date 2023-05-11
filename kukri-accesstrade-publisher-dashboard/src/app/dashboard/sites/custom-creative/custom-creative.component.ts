import { HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { CreativeService, CustomCreative, LocalizationService, SiteService } from 'src/app/shared';
import { Angular5Csv } from 'angular5-csv/dist/Angular5-csv';
import { EMPTY_CELL } from '../../../shared/constants/custom-creative/custom-creative';

@Component({
  selector: 'app-custom-creative',
  templateUrl: './custom-creative.component.html',
  styleUrls: ['./custom-creative.component.scss']
})
export class CustomCreativeComponent implements OnInit {
  isMultipleCustomCreative: boolean;
  newCustomCreative: CustomCreative = new CustomCreative();
  siteId: number;
  progress: number;
  isGenerateFailed: boolean;
  isUploading = false;
  fileName = '';
  customCreatives: CustomCreative[];
  isVisibleGenerator: boolean;

    constructor(
        private siteService: SiteService,
        private creativeService: CreativeService,
        private localizationService: LocalizationService
    ) {
    }

  ngOnInit() {
    this.isMultipleCustomCreative = true;
    this.siteId = this.siteService.getCurrentSiteId();
  }

  generate(data: CustomCreative) {
    this.fileName = this.newCustomCreative.campaignName + '-' + moment().format('MM-DD-YYYY');
    this.creativeService.generateCustomCreatives(this.siteId, data.campaignId, data).subscribe(
      (event: HttpEvent<any>) => {
        switch (event.type) {
          case HttpEventType.Sent:
            this.isVisibleGenerator = true;
            break;
          case HttpEventType.UploadProgress:
            this.progress = Math.round((event.loaded / event.total) * 100);
            this.isUploading = !!(this.progress > 0 && this.progress < 100);
            break;
          case HttpEventType.Response:
            this.customCreatives = event.body;
            break;
        }
      },
      (error: HttpErrorResponse) => {
        this.isGenerateFailed = true;
      }
    );
  }

  confirmDialog() {
        this.isVisibleGenerator = false;
    }
  download() {
        this.isVisibleGenerator = false;

        if ( this.customCreatives.length === 0 ) {
            return;
        }

        const csv = this.customCreatives.map( ( creative ) => {
            const subIds = creative.subIds.map( ( subId ) => {
                return subId.name + '=' + subId.value;
            } ).join( '\n' );

            return {
                siteId: creative.siteId,
                campaignName: creative.campaignName || EMPTY_CELL,
                name: creative.name || EMPTY_CELL,
                affiliateLink: creative.affiliateLink || EMPTY_CELL,
                landingUrl: creative.landingUrl || EMPTY_CELL,
                imageUrl: creative.imageUrl || EMPTY_CELL,
                imageLink: creative.imageLink || EMPTY_CELL,
                anchorText: creative.anchorText || EMPTY_CELL,
                trackingTemplate: creative.trackingTemplate || EMPTY_CELL,
                finalUrl: creative.finalUrl || EMPTY_CELL,
                subIds
            };
        } );

        const headers = Object.keys( csv[0] ).join( ',' );
        const localizeHeader = headers.split( ',' ).map( ( item ) => {
            return this.localizationService.localize( item );
        } );

        const options = {
            fieldSeparator: ',',
            quoteStrings: '"',
            decimalseparator: '.',
            showLabels: true,
            showTitle: false,
            useBom: true,
            noDownload: false,
            headers: localizeHeader
        };

        new Angular5Csv( csv, this.fileName, options );
    }
}

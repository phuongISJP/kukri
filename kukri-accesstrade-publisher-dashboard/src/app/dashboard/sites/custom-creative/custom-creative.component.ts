import {
    HttpErrorResponse,
    HttpEvent,
    HttpEventType
} from '@angular/common/http';
import {
    Component,
    OnInit
} from '@angular/core';
import * as moment from 'moment';
import {
    CreativeService,
    CustomCreative,
    SiteService
} from 'src/app/shared';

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
  isUploading: boolean = false;
  fileName: string = '';
  customCreatives: CustomCreative[];
  isVisibleGenerator: boolean;

  constructor(private siteService: SiteService, private creativeService: CreativeService) { }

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
        if ( this.customCreatives.length > 0 ) {
            const header = Object.keys( this.customCreatives[0] ).join( ',' );
            let csvHeader = `${ header }\n`;
            this.customCreatives.forEach( ( creative ) => {
                const row = Object.values( creative ).slice( 0, -1 ).join( ',' );
                const subIdsRow = creative.subIds.length > 0 ? creative.subIds.map( ( subId ) => {
                    return subId.name + '=' + subId.value;
                } ).join( ',' ) : '';
                csvHeader += `${ row },${ subIdsRow }\n`;
            } );
            const blob = new Blob( [csvHeader], { type: 'text/csv' } );
            const url = window.URL.createObjectURL( blob );
            const a = document.createElement( 'a' );
            a.href = url;
            a.download = this.fileName + '.csv';
            a.click();
            window.URL.revokeObjectURL( url );
            a.remove();
        }
    }
}

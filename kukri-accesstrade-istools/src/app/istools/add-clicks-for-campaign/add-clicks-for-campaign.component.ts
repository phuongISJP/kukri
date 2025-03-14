import { AlertsService, CampaignService, HttpCancelService, Permissions, PermissionService, SharedFunctions } from '../../shared';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HttpEvent, HttpEventType } from '@angular/common/http';
import { insertClickMessages, insertClickPermissions } from '../../shared/components/campaigns/add-click-for-campaign';

@Component( {
    selector: 'app-add-clicks-for-campaign',
    templateUrl: './add-clicks-for-campaign.component.html',
    styleUrls: ['./add-clicks-for-campaign.component.scss']
} )
export class AddClicksForCampaignComponent implements OnInit {
    @ViewChild( 'fileInput', { static: false } ) fileInput: ElementRef;
    file: File;
    progress: number;
    fileName: string;
    fileSize: number;
    uploading = false;
    hasPermission: boolean;
    errorMessage: string;

    constructor(
        private campaignService: CampaignService,
        private permissionService: PermissionService,
        private httpCancelService: HttpCancelService,
        private alertService: AlertsService,
        public sharedFn: SharedFunctions
    ) {
    }

    ngOnInit() {
        this.hasAccess( Permissions.insertClick, insertClickPermissions.noPermissions );
    }

    cancelPendingRequests() {
        this.httpCancelService.cancelPendingRequests();
    }

    clearFile() {
        this.fileInput.nativeElement.value = '';
        this.file = null;
        this.uploading = false;
        this.progress = -1;
        this.cancelPendingRequests();
    }

    showError( msg: string ) {
        this.alertService.showError( msg );
    }

    showSuccess( msg: string ) {
        this.alertService.showSuccess( msg );
    }

    getFileInfo( event: any ) {
        if ( event  ) {
            this.file =  event[0];
            if ( this.file.type !== 'text/csv' ) {
                this.showError( 'Please choose csv file format' );
                this.clearFile();
            } else {
                this.progress = -1;
                this.fileName = this.file.name;
                this.fileSize = this.file.size;
            }
        }
    }

    uploadFile(): void {
        this.campaignService.addClicks( this.file ).subscribe( {
                next: ( event: HttpEvent<any> ) => {
                    switch ( event.type ) {
                        case HttpEventType.UploadProgress:
                            this.progress = Math.round( (event.loaded / event.total) * 100 );
                            this.uploading = !!(this.progress > 0 && this.progress < 100);
                            break;
                        case HttpEventType.Response:
                            setTimeout( () => {
                                this.progress = 0;
                                this.clearFile();
                                this.showSuccess( insertClickMessages.insertCLickSuccessMessage );
                            }, 1000 );
                    }
                },
                error: error => {
                    this.clearFile();
                    switch ( error.status ) {
                        case 400:
                            this.showError( error.error.errorMessage );
                            break;
                        default:
                            this.showError( insertClickMessages.insertCLickFailMessage );
                            break;
                    }
                }
            }
        );
    }

    hasAccess( permissionName: string, errorMessage: string ) {
        this.permissionService.hasPermission( permissionName ).subscribe(
            res => {
                if ( res ) {
                    this.hasPermission = true;
                } else {
                    this.errorMessage = errorMessage;
                }
            },
            error => {
                this.errorMessage = error.error.errorMessage;
            }
        );
    }

}

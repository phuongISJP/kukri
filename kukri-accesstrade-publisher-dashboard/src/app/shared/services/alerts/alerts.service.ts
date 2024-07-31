import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AlertsService {
    constructor(
        private toastr: ToastrService
    ) {
    }

    showSuccessSimple( message: string ) {
        this.toastr.success( message, '', {
            toastClass: 'toast-success',
            positionClass: 'toast-top-center'
        } );
    }

    showErrorSimple( message: string ) {
        this.toastr.error( message, '', {
            toastClass: 'toast-error',
            positionClass: 'toast-top-center'
        } );
    }

    showSuccess( title: string, message?: string ) {
        const innerHtml = this.generateHtml( title, 'toast-icon-success', message );
        this.toastr.success( innerHtml, '', {
            toastClass: 'toast-success',
        } );

    }

    showError( title: string, message?: string ) {
        const innerHtml = this.generateHtml( title, 'toast-icon-error', message );
        this.toastr.error( innerHtml, '', {
            toastClass: 'toast-error',
        } );

    }

    showWarning( title: string, message?: string ) {
        const innerHtml = this.generateHtml( title, 'toast-icon-warning', message );
        this.toastr.warning( innerHtml, '', {
            toastClass: 'toast-warning',
        } );
    }

    showInfo( title: string, message?: string ) {
        const innerHtml = this.generateHtml( title, 'toast-icon-info', message );
        this.toastr.info( innerHtml, '', {
            toastClass: 'toast-info',
        } );
    }

    private generateHtml( title: string, iconType: string, message?: string ) {
        return `<div class="message-inner">
                                <i class="${iconType}"></i>
                                <div class="message-content">
                                    <div class="toast-message-title">${title}</div>
                                    <div class="toast-message-body">${message || ''}</div>
                                </div>
                               </div>`;
    }
}

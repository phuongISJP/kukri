import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AlertsService {
    constructor(
        private toastr: ToastrService
    ) { }

    showError( msg: string, title: string = '', timeOut: number = 3000 ) {
        this.toastr.show( msg, title, {
            timeOut,
            positionClass: 'toast-top-center',
            toastClass: 'global-toast-error',
        } );
    }

    showSuccess( msg: string, title: string = '', timeOut: number = 3000 ) {
        this.toastr.show( msg, title, {
            timeOut,
            positionClass: 'toast-top-center',
            toastClass: 'global-toast-success',
        } );
    }
};
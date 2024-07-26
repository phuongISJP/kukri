import {Injectable} from '@angular/core';
import {ToastrService} from "ngx-toastr";

@Injectable()
export class AlertsService {
    constructor(
        private toastr: ToastrService
    ) {
    }

    showSuccessSimple(message: string) {
        this.toastr.success(message, '', {
            timeOut: 3000,
            toastClass: 'toast-success',
            positionClass: 'toast-top-center'
        });
    }

    showErrorSimple(message: string) {
        this.toastr.error(message, '', {
            timeOut: 3000,
            toastClass: 'toast-error',
            positionClass: 'toast-top-center'
        });
    }
}

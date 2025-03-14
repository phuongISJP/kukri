import {Injectable} from "@angular/core";
import {ToastrService} from "ngx-toastr";
import {LocalizationService} from "../common";

@Injectable()
export class AlertService {
    constructor(
        private toast: ToastrService,
        private localizationService: LocalizationService,
    ) {
    }

    showError(msg: string) {
        const message = this.localizationService.localize(msg);
        this.toast.show(message, "", {
            timeOut: 3000,
            positionClass: "toast-top-center",
            toastClass: 'global-toast-error',
        });
    }

    showSuccess(msg: string) {
        const message = this.localizationService.localize(msg);
        this.toast.show(message, "", {
            timeOut: 3000,
            positionClass: "toast-top-center",
            toastClass: 'global-toast-success',
        });
    }
}

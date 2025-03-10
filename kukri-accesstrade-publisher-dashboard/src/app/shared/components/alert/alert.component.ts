import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";

@Component({
    selector: "app-alert",
    templateUrl: "alert.component.html",
})
export class AlertComponent implements OnChanges {
    @Input() alertSwitch: boolean = false;
    @Input() alertClassName: string = "";
    @Input() messages: string = "";

    isActive: boolean = false;
    private timeOut: number = 5000;
    private timeOutSession: any;

    ngOnChanges(changes: SimpleChanges) {
        if (changes.alertSwitch?.currentValue !== undefined) {
            this.handleAlertSwitch(changes.alertSwitch.currentValue);
        }

        if (changes.alertClassName?.currentValue !== undefined) {
            this.alertClassName = changes.alertClassName.currentValue;
        }

        if (changes.message?.currentValue !== undefined) {
            this.messages = changes.message.currentValue;
        }
    }

    private handleAlertSwitch(newValue: boolean) {
        if (newValue) {
            this.activateAlert();
        } else {
            this.deactivateAlert();
        }
    }

    private activateAlert() {
        this.isActive = true;
        this.resetTimeout();
    }

    private deactivateAlert() {
        this.isActive = false;
        clearTimeout(this.timeOutSession);
    }

    private resetTimeout() {
        clearTimeout(this.timeOutSession);
        this.timeOutSession = setTimeout(() => {
            this.deactivateAlert();
        }, this.timeOut);
    }
}

import {Component, EventEmitter, Input, Output} from "@angular/core";

@Component({
    selector: 'at-toggle-switch-button',
    templateUrl: './toggle-switch-button.component.html',
    styleUrls: ['./toggle-switch-button.component.scss']
})
export class ToggleSwitchButtonComponent {
    @Input() checked = false
    @Output() changeStatus: EventEmitter<boolean> = new EventEmitter()

constructor() {}

    onChangeStatus() {
        this.checked = !this.checked
        this.changeStatus.emit(this.checked)
    }
}
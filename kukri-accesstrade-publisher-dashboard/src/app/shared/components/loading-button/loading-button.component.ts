/**
 *    @buttonType: This is used to define the type of the button, you can use the bootstrap button types like:
 *    normal button: btn-primary, btn-default, btn-success, btn-danger, btn-warning, btn-info, btn-link
 *    outline button: btn-outline-primary, btn-outline-default, btn-outline-success, btn-outline-danger, btn-outline-warning, btn-outline-info
 *    @buttonSize: This is used to define the size of the button, you can use the bootstrap button sizes like:
 *    btn-lg, btn-sm, btn-xs
 *    @spinnerType: This is used to define the type of the spinner, you can use the bootstrap spinner types like:
 *    spinner-border, spinner-grow
 *    @spinnerColor: This is used to define the color of the spinner, you can use the bootstrap spinner colors like:
 *    text-primary, text-secondary, text-success, text-danger, text-warning, text-info, text-light, text-dark, text-white
 **/

import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
@Component({
    selector: 'loading-button',
    templateUrl: 'loading-button.component.html',
    styleUrls: ['loading-button.component.scss']
})

export class LoadingButtonComponent implements OnInit {
    @Input() buttonText = 'Loading...';
    @Input() isDisabled = true;
    @Input() buttonClass: '';
    @Input() spinnerClass: '';
    @Input() buttonType = 'btn-primary';
    @Input() buttonSize: string;
    @Input() spinnerType = 'spinner-border';
    @Input() spinnerColor = '';
    @Output() clickEvent: EventEmitter<any> = new EventEmitter();

    constructor() {
    }

    ngOnInit(): void {

    }

    clickButton() {
        this.clickEvent.emit();
    }
}

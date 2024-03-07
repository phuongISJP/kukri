import {Directive, ElementRef, Renderer2, Input, OnChanges} from '@angular/core';

@Directive({
    selector: '[showLoading]'
})
export class LoadingButtonDirective implements OnChanges {
    @Input() showLoading = false;
    @Input() spinnerPosition = 'right';
    @Input() spinnerSize = 'sm';

    constructor(private el: ElementRef, private renderer: Renderer2) {
    }

    ngOnChanges(): void {
        const button = this.el.nativeElement;
        if (this.showLoading && button) {
            const spinner = this.renderer.createElement('span');
            this.renderer.addClass(spinner, 'spinner-border');
            this.renderer.addClass(spinner, `spinner-border-${this.spinnerSize}`);
            this.renderer.setProperty(button, 'disabled', true);
            if (this.spinnerPosition === 'left') {
                this.renderer.insertBefore(button, spinner, button.firstChild);
                this.renderer.setStyle(spinner, 'margin-right', '0.5rem');

            }
            if (this.spinnerPosition === 'right') {
                this.renderer.appendChild(this.el.nativeElement, spinner);
            }


        } else {
            this.renderer.setProperty(button, 'disabled', false);
            const spinner = this.el.nativeElement.querySelector('.spinner-border');
            if (spinner) {
                this.renderer.removeChild(this.el.nativeElement, spinner);
            }
        }
    }
}
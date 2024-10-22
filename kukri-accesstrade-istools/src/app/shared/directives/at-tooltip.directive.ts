/**
 * Created by Thach Nguyen
 * Tooltip Directive
 * This directive is used to show tooltip for element
 * Usage:
 * @param {string} atTooltip: Tooltip text
 * @param {string} tooltipPlacement: Tooltip placement
 * @example
 * <div atTooltip="Tooltip text" tooltipPlacement="top"></div>
 *
 */
import {Directive, Input, ElementRef, HostListener, Renderer2} from '@angular/core';

@Directive({
    selector: '[atTooltip]'
})
export class TooltipDirective {
    @Input('atTooltip') tooltipText: string;
    @Input('tooltipPlacement') tooltipPlacement: string;
    constructor(private el: ElementRef, private renderer: Renderer2) {}

    @HostListener('mouseenter') onMouseEnter() {
        this.showTooltip();
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.hideTooltip();
    }

    private showTooltip() {
        this.renderer.setAttribute(this.el.nativeElement, 'tooltip', this.tooltipText);
        if (this.tooltipPlacement) {
            this.renderer.setAttribute(this.el.nativeElement, 'flow', this.tooltipPlacement);
        }
    }

    private hideTooltip() {
        this.renderer.removeAttribute(this.el.nativeElement, 'tooltip');
        this.renderer.removeAttribute(this.el.nativeElement, 'flow');
    }
}

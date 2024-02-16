import { Directive, ElementRef, HostListener } from '@angular/core';
@Directive({
    selector: '[appScrollTab]'
})
export class ScrollTabDirective {
    constructor(private el: ElementRef) { }
    @HostListener('click', ['$event'])
    onClick(event: MouseEvent): void {
        let tabElement = event.target as HTMLElement;
        while (tabElement && !tabElement.matches('li, div')) {
            tabElement = tabElement.parentElement;
        }
        if (tabElement) {
            const tabContainer = this.el.nativeElement;
            if (tabElement.offsetLeft < tabContainer.scrollLeft) {
                tabContainer.scrollLeft = tabElement.offsetLeft - 50;
            }

            const tabRight = tabElement.offsetLeft + tabElement.offsetWidth;
            const containerVisibleRight = tabContainer.scrollLeft + tabContainer.offsetWidth;
            if (tabRight > containerVisibleRight) {
                tabContainer.scrollLeft = tabRight - tabContainer.offsetWidth + 50;
            }
        }
    }
}

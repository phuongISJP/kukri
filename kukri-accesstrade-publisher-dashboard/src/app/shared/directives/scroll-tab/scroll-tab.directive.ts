import { Directive, ElementRef, HostListener } from '@angular/core';
@Directive({
    selector: '[appScrollTab]'
})
export class ScrollTabDirective {
    constructor(private el: ElementRef) { }
    isMobile = window.innerWidth < 768;
    @HostListener('click', ['$event'])
    onClick(event: MouseEvent): void {
        let tabElement = event.target as HTMLElement;
        while (tabElement && !tabElement.matches('li')) {
            tabElement = tabElement.parentElement;
        }
        if (tabElement && this.isMobile) {
            tabElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
    @HostListener('selectedIndexChange', ['$event'])
    onTabChange(index: number) {
        const tabGroupElement = this.el.nativeElement;
        const activeTabLabel = tabGroupElement.querySelector('.mat-tab-label-active');
        if (activeTabLabel && this.isMobile) {
            activeTabLabel.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
}

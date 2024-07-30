import { Directive, ElementRef, HostListener } from '@angular/core';
@Directive({
    selector: '[appScrollTab]'
})
export class ScrollTabDirective {
    constructor(private el: ElementRef) { }
    @HostListener('click', ['$event'])
    onClick(event: MouseEvent): void {
        const target = event.target as HTMLElement;
        if (target.classList.contains('tab-item')) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
    @HostListener('selectedIndexChange', ['$event'])
    onTabChange(index: number) {
        const tabGroupElement = this.el.nativeElement;
        const activeTabLabel = tabGroupElement.querySelector('.mat-tab-label-active');
        if (activeTabLabel) {
            activeTabLabel.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
}

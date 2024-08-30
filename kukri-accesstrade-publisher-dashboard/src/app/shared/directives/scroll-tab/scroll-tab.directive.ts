import { Directive, ElementRef, HostListener, Input } from '@angular/core';
@Directive({
    selector: '[appScrollTab]'
})
export class ScrollTabDirective {
    @Input() selector: string = '.tab-item';
    constructor(private el: ElementRef) { }
    @HostListener('click', ['$event'])
    onClick(event: MouseEvent): void {
        const tabElement = (event.target as HTMLElement).closest('.tab-item');
        if (tabElement) {
            tabElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
    @HostListener('selectedIndexChange', ['$event'])
    onTabChange(index: number) {
        const tabGroupElement = this.el.nativeElement;
        const activeTabLabel = tabGroupElement.querySelector('.cdk-focused');
        if (activeTabLabel) {
            activeTabLabel.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center'});
        }
    }
}

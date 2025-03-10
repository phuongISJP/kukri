import { Directive, ElementRef, EventEmitter, Input, Output } from '@angular/core';

declare let $: any;

@Directive({
    selector: '[appDateRangePicker]',
    standalone: true
})
export class DateRangePickerDirective {
    @Input() options!: any
    @Output() selected: EventEmitter<any> = new EventEmitter();
    private picker: any

    constructor(private el: ElementRef) {}

    ngOnInit(): void {
        const element = this.el.nativeElement;

        this.picker = $(element).daterangepicker(
            this.options,
            (start: any, end: any) => {
                this.selected.emit({ start, end });
            }
        );
    }
}

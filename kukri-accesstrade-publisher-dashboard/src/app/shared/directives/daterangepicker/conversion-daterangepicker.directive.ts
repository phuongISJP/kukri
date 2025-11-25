import { Directive, ElementRef, EventEmitter, Input, Output, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';

declare const global: any;
declare let $: any;

/**
 * Utility function to safely access the global object across different environments
 * @returns The global object (window, globalThis, or global) with proper fallback
 */
function getGlobalObject(): any {
    if (typeof window !== 'undefined') {
        return window as any;
    }
    if (typeof globalThis !== 'undefined') {
        return globalThis as any;
    }
    if (typeof global !== 'undefined') {
        return global as any;
    }
    return {};
}

@Directive({
    selector: '[conversionDateRangePicker]',
    standalone: true
})
export class ConversionDateRangePicker implements OnInit, OnDestroy, OnChanges {
    @Input() options!: any
    @Output() selected: EventEmitter<any> = new EventEmitter();
    @Output() opened: EventEmitter<void> = new EventEmitter();
    @Output() closed: EventEmitter<void> = new EventEmitter();
    private picker: any
    private isInitialized = false

    constructor(private el: ElementRef) { }

    ngOnInit(): void {
        this.initializeDateRangePicker();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['options'] && !changes['options'].firstChange && this.isInitialized) {
            this.destroyPicker();
            this.initializeDateRangePicker();
        }
    }

    ngOnDestroy(): void {
        this.destroyPicker();
    }

    private initializeDateRangePicker(): void {
        if (this.isInitialized) {
            return;
        }

        const element = this.el.nativeElement;

        const g: any = getGlobalObject();
        if (typeof g.$ === 'undefined') {
            console.error('jQuery is not available');
            return;
        }

        if (typeof g.$.fn === 'undefined' || typeof g.$.fn.daterangepicker === 'undefined') {
            console.error('daterangepicker plugin is not available');
            return;
        }

        this.destroyPicker();

        try {
            this.preInjectConversionReportStyles();

            this.picker = g.$(element).daterangepicker(
                this.options,
                (start: any, end: any) => {
                    this.selected.emit({ start, end });
                }
            );
            this.isInitialized = true;

            g.$(element).on('show.daterangepicker', () => {
                this.ensureSingleInstance();
                this.adjustArrowPosition();
                this.applyImmediatePositioning();
                this.opened.emit();
            });

            g.$(element).on('hide.daterangepicker', () => {
                this.closed.emit();
            });

        } catch (error) {
            console.error('Error initializing daterangepicker:', error);
        }
    }

    private destroyPicker(): void {
        if (this.picker && this.isInitialized) {
            try {
                const element = this.el.nativeElement;
                const g: any = getGlobalObject();
                g.$(element).off('show.daterangepicker');
                g.$(element).off('hide.daterangepicker');
                g.$(element).data('daterangepicker')?.remove();
                this.picker = null;
                this.isInitialized = false;
            } catch (error) {
                console.error('Error destroying daterangepicker:', error);
            }
        }
    }

    private ensureSingleInstance(): void {
        setTimeout(() => {
            const allPickers = $('.daterangepicker');
            if (allPickers.length > 1) {
                allPickers.not(':last').remove();
            }
        }, 10);
    }

    private adjustArrowPosition(): void {
        setTimeout(() => {
            const conversionReportElement = this.el.nativeElement.closest('app-conversion-report-search');
            if (conversionReportElement) {
                const daterangepicker = document.querySelector('.daterangepicker.opensleft');
                if (daterangepicker) {
                    daterangepicker.classList.add('conversion-report-daterangepicker');

                    const existingStyle = document.getElementById('conversion-report-daterangepicker-arrow-override');
                    if (!existingStyle) {
                        const style = document.createElement('style');
                        style.id = 'conversion-report-daterangepicker-arrow-override';
                        style.textContent = `
                            .conversion-report-daterangepicker.opensleft:before {
                                right: 92% !important;
                                transform: translateX(50%) !important;
                            }
                         
                            .conversion-report-daterangepicker {
                                left: 250px!important;
                            }

                            .daterangepicker.conversion-report-daterangepicker.opensleft:before {
                                right: 92% !important;
                                transform: none !important;
                            }

                            @media screen and (max-width: 768px) {
                                .conversion-report-daterangepicker.opensleft:before {
                                    right: 30px !important;
                                    transform: none !important;
                                }
                                .conversion-report-daterangepicker.opensleft:after {
                                    right: 31px !important;
                                    transform: none !important;
                                }
                            }
                        `;
                        document.head.appendChild(style);
                    }
                }
            }
        }, 100);
    }

    private preInjectConversionReportStyles(): void {
        const conversionReportElement = this.el.nativeElement.closest('app-conversion-report-search');
        if (conversionReportElement) {
            const existingStyle = document.getElementById('conversion-report-immediate-positioning');
            if (!existingStyle) {
                const style = document.createElement('style');
                style.id = 'conversion-report-immediate-positioning';
                style.textContent = `
                    .daterangepicker.opensleft {
                        left: 250px !important;
                    }
                    .daterangepicker.opensleft:before {
                        right: 92% !important;
                    }
                    .daterangepicker.opensleft:after {
                        right: 93% !important;
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }

    private applyImmediatePositioning(): void {
        const conversionReportElement = this.el.nativeElement.closest('app-conversion-report-search');
        if (conversionReportElement) {
            const daterangepicker = document.querySelector('.daterangepicker.opensleft') as HTMLElement;
            if (daterangepicker) {
                daterangepicker.style.setProperty('left', '250px', 'important');
                daterangepicker.style.setProperty('position', 'absolute', 'important');
            }
        }
    }
}

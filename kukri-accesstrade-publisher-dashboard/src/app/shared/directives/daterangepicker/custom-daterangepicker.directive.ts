import { AfterViewInit, Directive, Input, OnDestroy } from '@angular/core';

declare const global: any;
import { DeviceService } from '../../services';
import { Subscription } from "rxjs";

declare let $: any;

@Directive( {
    selector: '[customDateRangePicker]',
    standalone: true
})
export class CustomDateRangePickerDirective implements AfterViewInit, OnDestroy {
    @Input() forceSingleRangePicker = false

    private subscription: Subscription;

    constructor(private deviceService: DeviceService) {}

    ngAfterViewInit() {
        this.checkAndApplyMobileStyles();

        this.subscription = this.deviceService.isMobile$.subscribe(isMobile => {
            if (isMobile || this.forceSingleRangePicker) {
                this.applyMobileStyles();
            } else {
                this.removeMobileStyles();
            }
        });
    }

    private checkAndApplyMobileStyles() {
        const isMobileViewport = window.innerWidth <= 767;
        if (isMobileViewport || this.forceSingleRangePicker) {
            this.applyMobileStyles();
        }
    }

    private applyMobileStyles() {
        this.injectMobileStyles();

        this.applyCalendarStyles();
        setTimeout(() => {
            this.applyCalendarStyles();
        }, 100);

        this.observeCalendarChanges();
    }

    private applyCalendarStyles() {
        const rightCalendar = $('.drp-calendar.right');
        if (rightCalendar && typeof rightCalendar.hide === 'function') {
            rightCalendar.hide();
        }
        const leftCalendar = $('.drp-calendar.left');
        if (leftCalendar && typeof leftCalendar.addClass === 'function') {
            leftCalendar.addClass('single');
        }
    }

    private injectMobileStyles() {
        const existingStyle = document.getElementById('mobile-calendar-override');
        if (!existingStyle) {
            const style = document.createElement('style');
            style.id = 'mobile-calendar-override';
            style.textContent = `
                @media screen and (max-width: 767px) {
                    .daterangepicker .drp-calendar.right {
                        display: none !important;
                    }

                    .daterangepicker .drp-calendar.left {
                        width: 100% !important;
                        padding: 0 !important;
                        float: none !important;
                    }

                    .daterangepicker .drp-calendar.left.single {
                        width: 100% !important;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    private observeCalendarChanges() {
        // Consolidated global detection logic for MutationObserver
        let ObserverCtor: any = undefined;
        if (typeof window !== 'undefined' && (window as any).MutationObserver) {
            ObserverCtor = (window as any).MutationObserver;
        } else if (typeof globalThis !== 'undefined' && (globalThis as any).MutationObserver) {
            ObserverCtor = (globalThis as any).MutationObserver;
        } else if (typeof global !== 'undefined' && (global as any).MutationObserver) {
            ObserverCtor = (global as any).MutationObserver;
        }
        // Only proceed if MutationObserver is available
        if (!ObserverCtor) {
            // MutationObserver is not available; skip observer setup
            return;
        }
        const observer = new ObserverCtor(() => {
            const parent = $('.prev.available').parent?.();
            const children = typeof parent?.children === 'function' ? parent.children() : undefined;
            const el = typeof children?.last === 'function' ? children.last() : undefined;
            if (el && typeof el.hasClass === 'function' && !el.hasClass('next available')) {
                if (typeof el.addClass === 'function') {
                    el.addClass('next available');
                }
                if (typeof $ !== 'undefined' && (!$('#mobile-picker-span') || !$('#mobile-picker-span').length)) {
                    if (typeof el.append === 'function') {
                        el.append('<span id="mobile-picker-span"></span>');
                    }
                }
            }
        });

        const calendarTables = $('.calendar-table');
        if (calendarTables && typeof calendarTables.each === 'function') {
            calendarTables.each((index: number, element: any) => {
                try {
                    observer.observe(element as any, { childList: true, subtree: true });
                } catch { /* ignore */ }
            });
        }
    }

    private removeMobileStyles() {
        const existingStyle = document.getElementById('mobile-calendar-override');
        if (existingStyle) {
            existingStyle.remove();
        }

        const rightCalendar = $('.drp-calendar.right');
        if (rightCalendar && typeof rightCalendar.show === 'function') {
            rightCalendar.show();
        }
        const leftCalendar = $('.drp-calendar.left');
        if (leftCalendar && typeof leftCalendar.removeClass === 'function') {
            leftCalendar.removeClass('single');
        }

        const mobileSpan = $('#mobile-picker-span');
        if (mobileSpan && typeof mobileSpan.remove === 'function') {
            mobileSpan.remove();
        }

        const parent = $('.prev.available').parent?.();
        const children = typeof parent?.children === 'function' ? parent.children() : undefined;
        const el = typeof children?.last === 'function' ? children.last() : undefined;
        if (el && typeof el.removeClass === 'function') {
            el.removeClass('next available');
        }
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}

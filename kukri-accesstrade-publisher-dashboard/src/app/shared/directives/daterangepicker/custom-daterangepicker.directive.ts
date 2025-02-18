import { AfterViewInit, Directive, Input, OnDestroy } from '@angular/core';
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
        this.subscription = this.deviceService.isMobile$.subscribe(isMobile => {
            if (isMobile || this.forceSingleRangePicker) {
                this.applyMobileStyles();
            } else {
                this.removeMobileStyles();
            }
        });
    }

    private applyMobileStyles() {
        $('.drp-calendar.right').hide();
        $('.drp-calendar.left').addClass('single');

        $('.calendar-table').on('DOMSubtreeModified', () =>  {
            const el = $('.prev.available').parent().children().last();
            if (el.hasClass('next available')) { return; }
            el.addClass('next available');
            el.append('<span id="mobile-picker-span"></span>');
        });
    }

    private removeMobileStyles() {
        $('.drp-calendar.right').show();
        $('.drp-calendar.left').removeClass('single');

        $('.calendar-table').on('DOMSubtreeModified', () =>  {
            const el = $('.prev.available').parent().children().last();
            if (el.hasClass('next available')) { return; }
            el.removeClass('next available');
            $('#mobile-picker-span').remove();
        });
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
}

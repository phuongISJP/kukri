import { Subject } from 'rxjs';
import { CustomDateRangePickerDirective } from 'src/app/shared/directives/daterangepicker/custom-daterangepicker.directive';

class MockDeviceService {
    isMobile$ = new Subject<boolean>();
}

describe('CustomDateRangePickerDirective', () => {
    let directive: CustomDateRangePickerDirective;
    let deviceService: MockDeviceService;
    let originalDollar: any;
    let originalMutationObserver: any;

    beforeEach(() => {
        jasmine.clock().install();
        deviceService = new MockDeviceService();
        directive = new CustomDateRangePickerDirective(deviceService as any);
        originalDollar = (globalThis as any).$;
        originalMutationObserver = (globalThis as any).MutationObserver;
    });

    afterEach(() => {
        jasmine.clock().uninstall();
        (globalThis as any).$ = originalDollar;
        (globalThis as any).MutationObserver = originalMutationObserver;

        const mobileStyle = document.getElementById('mobile-calendar-override');
        mobileStyle?.remove();
        const observerSpan = document.getElementById('mobile-picker-span');
        observerSpan?.remove();
    });

    it('Method ngAfterViewInit SHOULD apply mobile overrides WHEN single range picker is forced', () => {
        // given
        const hideSpy = jasmine.createSpy('hide');
        const addClassSpy = jasmine.createSpy('addClass');
        const appendSpy = jasmine.createSpy('append');

        class MockObserver {
            constructor(private callback: MutationCallback) {
                this.observe = jasmine.createSpy('observe').and.callFake(() => this.callback([] as any, {} as any));
            }
            observe: jasmine.Spy;
            disconnect = jasmine.createSpy('disconnect');
        }

        (globalThis as any).MutationObserver = MockObserver as any;

        (globalThis as any).$ = jasmine.createSpy('$').and.callFake((selector: any) => {
            if (selector === '.drp-calendar.right') {
                return { hide: hideSpy, show: jasmine.createSpy('show') };
            }
            if (selector === '.drp-calendar.left') {
                return { addClass: addClassSpy, removeClass: jasmine.createSpy('removeClass') };
            }
            if (selector === '#mobile-picker-span') {
                return { length: 0 };
            }
            if (selector === '.prev.available') {
                return {
                    parent: () => ({
                        children: () => ({
                            last: () => ({
                                hasClass: () => false,
                                addClass: jasmine.createSpy('lastAddClass'),
                                removeClass: jasmine.createSpy('lastRemoveClass'),
                                append: appendSpy
                            })
                        })
                    })
                };
            }
            if (selector === '.calendar-table') {
                return {
                    each: (cb: Function) => cb(0, document.createElement('div'))
                };
            }
            return { length: 0 };
        });

        // when
        directive.forceSingleRangePicker = true;
        directive.ngAfterViewInit();
        jasmine.clock().tick(200);

        // then
        expect(hideSpy).toHaveBeenCalled();
        expect(addClassSpy).toHaveBeenCalledWith('single');
        expect(document.getElementById('mobile-calendar-override')).toBeTruthy();
        expect(appendSpy).toHaveBeenCalled();

        directive.ngOnDestroy();
    });

    it('Method ngAfterViewInit SHOULD remove mobile overrides WHEN device emits desktop view', () => {
        // given
        const hideSpy = jasmine.createSpy('hide');
        const showSpy = jasmine.createSpy('show');
        const addClassSpy = jasmine.createSpy('addClass');
        const removeClassSpy = jasmine.createSpy('removeClass');
        const removeSpy = jasmine.createSpy('remove');

        class MockObserver {
            constructor() { }
            observe() { /* noop */ }
            disconnect() { /* noop */ }
        }
        (globalThis as any).MutationObserver = MockObserver as any;

        (globalThis as any).$ = jasmine.createSpy('$').and.callFake((selector: any) => {
            if (selector === '.drp-calendar.right') {
                return { hide: hideSpy, show: showSpy };
            }
            if (selector === '.drp-calendar.left') {
                return { addClass: addClassSpy, removeClass: removeClassSpy };
            }
            if (selector === '#mobile-picker-span') {
                return { length: 1, remove: removeSpy };
            }
            if (selector === '.prev.available') {
                return {
                    parent: () => ({
                        children: () => ({
                            last: () => ({
                                hasClass: () => true,
                                addClass: jasmine.createSpy('lastAddClass'),
                                removeClass: removeClassSpy
                            })
                        })
                    })
                };
            }
            if (selector === '.calendar-table') {
                return {
                    each: (cb: Function) => cb(0, document.createElement('div'))
                };
            }
            return { length: 0 };
        });

        // when
        directive.forceSingleRangePicker = false;
        directive.ngAfterViewInit();
        jasmine.clock().tick(0);

        deviceService.isMobile$.next(false);
        jasmine.clock().tick(200);

        // then
        expect(showSpy).toHaveBeenCalled();
        expect(removeClassSpy).toHaveBeenCalledWith('single');
        expect(removeSpy).toHaveBeenCalled();

        directive.ngOnDestroy();
    });
});

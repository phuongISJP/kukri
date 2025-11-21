import { ConversionDateRangePicker } from 'src/app/shared/directives/daterangepicker/conversion-daterangepicker.directive';

describe('ConversionDateRangePicker', () => {
    let directive: ConversionDateRangePicker;
    let element: HTMLInputElement;
    let originalDollar: any;

    beforeEach(() => {
        jasmine.clock().install();
        element = document.createElement('input');
        directive = new ConversionDateRangePicker({ nativeElement: element } as any);
        directive.options = { autoApply: true };
        originalDollar = (globalThis as any).$;
    });

    afterEach(() => {
        jasmine.clock().uninstall();
        (globalThis as any).$ = originalDollar;
    });

    it('Method ngOnInit SHOULD log error WHEN jQuery library is missing', () => {
        // given
        (globalThis as any).$ = undefined;
        const errorSpy = spyOn(console, 'error');

        // when
        directive.ngOnInit();

        // then
        expect(errorSpy).toHaveBeenCalledWith('jQuery is not available');
    });

    it('Method ngOnInit SHOULD setup daterangepicker and events WHEN plugin hooks are available', () => {
        // given
        const selectedSpy = spyOn(directive.selected, 'emit');
        const openedSpy = spyOn(directive.opened, 'emit');
        const closedSpy = spyOn(directive.closed, 'emit');

        const removeSpy = jasmine.createSpy('remove');
        const onHandlers: Record<string, Function[]> = {
            'show.daterangepicker': [],
            'hide.daterangepicker': [],
        };

        const jqueryInstance = {
            daterangepicker: jasmine.createSpy('daterangepicker').and.callFake((_options: any, callback: Function) => {
                callback('2024-02-01', '2024-02-28');
                return {};
            }),
            on: jasmine.createSpy('on').and.callFake((eventName: keyof typeof onHandlers, handler: Function) => {
                onHandlers[eventName]?.push(handler);
                return jqueryInstance;
            }),
            off: jasmine.createSpy('off'),
            data: jasmine.createSpy('data').and.callFake(() => ({ remove: removeSpy })),
        };

        const jqueryMock = jasmine.createSpy('$').and.callFake((arg: any) => {
            if (arg === element) {
                return jqueryInstance;
            }
            return { length: 0 };
        });
        (jqueryMock as any).fn = { daterangepicker: () => undefined };

        (globalThis as any).$ = jqueryMock;
        spyOn(document, 'querySelector').and.returnValue(null);
        spyOn(document, 'getElementById').and.returnValue(null);

        // when
        directive.ngOnInit();

        // then
        expect(jqueryMock).toHaveBeenCalledWith(element);
        expect(jqueryInstance.daterangepicker).toHaveBeenCalledWith(directive.options, jasmine.any(Function));
        expect(selectedSpy).toHaveBeenCalledWith({ start: '2024-02-01', end: '2024-02-28' });

        onHandlers['show.daterangepicker'].forEach(handler => handler());
        onHandlers['hide.daterangepicker'].forEach(handler => handler());

        expect(openedSpy).toHaveBeenCalled();
        expect(closedSpy).toHaveBeenCalled();

        directive.ngOnDestroy();
        expect(jqueryInstance.off).toHaveBeenCalledWith('show.daterangepicker');
        expect(jqueryInstance.off).toHaveBeenCalledWith('hide.daterangepicker');
        expect(removeSpy).toHaveBeenCalled();

        jasmine.clock().tick(200);
    });
});

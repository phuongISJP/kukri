import { DateRangePickerDirective } from 'src/app/shared/directives/daterangepicker/daterangepicker.directive';

describe('DateRangePickerDirective', () => {
    let element: HTMLInputElement;
    let directive: DateRangePickerDirective;
    let originalDollar: any;

    beforeEach(() => {
        element = document.createElement('input');
        directive = new DateRangePickerDirective({ nativeElement: element } as any);
        directive.options = { autoApply: true };
        originalDollar = (globalThis as any).$;
    });

    afterEach(() => {
        (globalThis as any).$ = originalDollar;
    });

    it('Method ngOnInit SHOULD initialize daterangepicker WHEN plugin is available', () => {
        // given
        const selectedSpy = spyOn(directive.selected, 'emit');
        const daterangepickerSpy = jasmine.createSpy('daterangepicker').and.callFake((_options: any, callback: Function) => {
            callback('2024-01-01', '2024-01-31');
            return { remove: () => undefined };
        });

        (globalThis as any).$ = jasmine.createSpy('$').and.returnValue({
            daterangepicker: daterangepickerSpy
        });

        // when
        directive.ngOnInit();

        // then
        expect((globalThis as any).$).toHaveBeenCalledWith(element);
        expect(daterangepickerSpy).toHaveBeenCalledWith(directive.options, jasmine.any(Function));
        expect(selectedSpy).toHaveBeenCalledWith({
            start: '2024-01-01',
            end: '2024-01-31'
        });
    });
});

import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DraggableScrollDirective } from 'src/app/shared/directives/draggable-scroll/draggable-scroll.directive';

@Component({
    template: `
        <div draggableScroll style="width: 200px; overflow: auto;">
            <div style="width: 1000px; height: 20px;"></div>
        </div>
    `
})
class DraggableScrollHostComponent { }

describe('DraggableScrollDirective', () => {
    let fixture: ComponentFixture<DraggableScrollHostComponent>;
    let element: HTMLElement;
    let directive: DraggableScrollDirective;

    function createMouseEvent(type: string, pageX: number): MouseEvent {
        const event = new MouseEvent(type, { clientX: pageX });
        Object.defineProperty(event, 'pageX', { value: pageX });
        return event;
    }

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [DraggableScrollHostComponent, DraggableScrollDirective],
        }).compileComponents();

        fixture = TestBed.createComponent(DraggableScrollHostComponent);
        fixture.detectChanges();

        const debugElement = fixture.debugElement.query(By.directive(DraggableScrollDirective));
        element = debugElement.nativeElement as HTMLElement;
        directive = debugElement.injector.get(DraggableScrollDirective);

        Object.defineProperty(element, 'offsetLeft', { value: 0, writable: false });
        let scrollPosition = 0;
        Object.defineProperty(element, 'scrollLeft', {
            get: () => scrollPosition,
            set: (value: number) => { scrollPosition = value; },
            configurable: true
        });
    });

    it('Method onMouseDown SHOULD update cursor to grabbing WHEN drag starts', () => {
        // given
        const mouseDownEvent = createMouseEvent('mousedown', 50);

        // when
        directive.onMouseDown(mouseDownEvent);

        // then
        expect(element.style.cursor).toBe('grabbing');
    });

    it('Method onMouseUp SHOULD reset cursor WHEN drag ends', () => {
        // given
        directive.onMouseDown(createMouseEvent('mousedown', 20));

        // when
        directive.onMouseUp();

        // then
        expect(element.style.cursor).toBe('grab');
    });

    it('Method onMouseMove SHOULD adjust scroll position WHEN mouse moves during drag', () => {
        // given
        directive.onMouseDown(createMouseEvent('mousedown', 100));

        // when
        directive.onMouseMove(createMouseEvent('mousemove', 140));

        // then
        expect(element.scrollLeft).toBe(-60);
    });

    it('Method onMouseLeave SHOULD reset cursor WHEN pointer exits element', () => {
        // given
        directive.onMouseDown(createMouseEvent('mousedown', 60));

        // when
        directive.onMouseLeave();

        // then
        expect(element.style.cursor).toBe('grab');
    });

    it('Method onWheelScroll SHOULD apply inertia WHEN wheel event occurs', () => {
        // given
        const originalRequestAnimationFrame = window.requestAnimationFrame;
        const originalCancelAnimationFrame = window.cancelAnimationFrame;
        const originalSetTimeout = window.setTimeout;

        const animationCallbacks: FrameRequestCallback[] = [];
        spyOn(window, 'requestAnimationFrame').and.callFake((callback: FrameRequestCallback) => {
            animationCallbacks.push(callback);
            return 1;
        });
        spyOn(window, 'cancelAnimationFrame').and.callThrough();
        spyOn(window, 'setTimeout').and.callFake(((handler: TimerHandler) => {
            if (typeof handler === 'function') {
                handler();
            }
            return 0 as unknown as number;
        }) as typeof setTimeout);

        const wheelEvent = {
            preventDefault: jasmine.createSpy('preventDefault'),
            deltaY: 120
        } as unknown as WheelEvent;

        // when
        directive.onWheelScroll(wheelEvent);

        // then
        expect(wheelEvent.preventDefault).toHaveBeenCalled();
        expect(window.requestAnimationFrame).toHaveBeenCalled();

        animationCallbacks.forEach(callback => callback(0));

        window.requestAnimationFrame = originalRequestAnimationFrame;
        window.cancelAnimationFrame = originalCancelAnimationFrame;
        window.setTimeout = originalSetTimeout;
    });
});

import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TooltipDirective } from 'src/app/shared/directives/at-tooltip/at-tooltip.directive';

@Component({
    template: `
        <div id="withPlacement" atTooltip="Tooltip text" tooltipPlacement="top">Hover me</div>
        <div id="withoutPlacement" atTooltip="Another tooltip">Hover me too</div>
    `
})
class TooltipHostComponent { }

describe('TooltipDirective', () => {
    let fixture: ComponentFixture<TooltipHostComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TooltipHostComponent, TooltipDirective],
        }).compileComponents();

        fixture = TestBed.createComponent(TooltipHostComponent);
        fixture.detectChanges();
    });

    it('Method onMouseEnter SHOULD set tooltip attributes WHEN placement is provided', () => {
        const debugElement = fixture.debugElement.query(By.css('#withPlacement'));
        const nativeElement = debugElement.nativeElement as HTMLElement;

        // given
        expect(nativeElement.hasAttribute('tooltip')).toBe(false);

        // when
        debugElement.triggerEventHandler('mouseenter', {});
        fixture.detectChanges();

        // then
        expect(nativeElement.getAttribute('tooltip')).toBe('Tooltip text');
        expect(nativeElement.getAttribute('flow')).toBe('top');
    });

    it('Method onMouseLeave SHOULD remove tooltip attributes WHEN tooltip is active', () => {
        const debugElement = fixture.debugElement.query(By.css('#withPlacement'));
        const nativeElement = debugElement.nativeElement as HTMLElement;

        // given
        debugElement.triggerEventHandler('mouseenter', {});
        fixture.detectChanges();

        // when
        debugElement.triggerEventHandler('mouseleave', {});
        fixture.detectChanges();

        // then
        expect(nativeElement.hasAttribute('tooltip')).toBe(false);
        expect(nativeElement.hasAttribute('flow')).toBe(false);
    });

    it('Method onMouseEnter SHOULD skip flow attribute WHEN placement is not provided', () => {
        const debugElement = fixture.debugElement.query(By.css('#withoutPlacement'));
        const nativeElement = debugElement.nativeElement as HTMLElement;

        // given
        expect(nativeElement.hasAttribute('flow')).toBe(false);

        // when
        debugElement.triggerEventHandler('mouseenter', {});
        fixture.detectChanges();

        // then
        expect(nativeElement.getAttribute('tooltip')).toBe('Another tooltip');
        expect(nativeElement.hasAttribute('flow')).toBe(false);
    });
});

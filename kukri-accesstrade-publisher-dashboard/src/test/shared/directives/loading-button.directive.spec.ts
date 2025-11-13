import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { LoadingButtonDirective } from 'src/app/shared/directives/loading-button/loading-button.directive';

@Component({
    template: `
        <button
            showLoading
            [showLoading]="loading"
            [spinnerPosition]="position"
            [spinnerSize]="size"
        >
            <span class="button-label">Submit</span>
        </button>
    `
})
class LoadingButtonHostComponent {
    loading = false;
    position: 'left' | 'right' = 'left';
    size = 'sm';
}

describe('LoadingButtonDirective', () => {
    let fixture: ComponentFixture<LoadingButtonHostComponent>;
    let component: LoadingButtonHostComponent;

    function getButton(): HTMLButtonElement {
        return fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;
    }

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [LoadingButtonHostComponent, LoadingButtonDirective],
        }).compileComponents();

        fixture = TestBed.createComponent(LoadingButtonHostComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('Method ngOnChanges SHOULD prepend spinner WHEN loading is active on the left', () => {
        // given
        component.loading = true;
        component.position = 'left';
        component.size = 'lg';
        fixture.detectChanges();

        const button = getButton();
        const spinner = button.querySelector('.spinner-border');

        // when
        // change detection already triggered above

        // then
        expect(button.disabled).toBe(true);
        expect(spinner).toBeTruthy();
        expect(spinner?.classList.contains('spinner-border-lg')).toBe(true);
        expect(spinner?.nextSibling).toBe(button.querySelector('.button-label'));
    });

    it('Method ngOnChanges SHOULD append spinner WHEN spinner position is right', () => {
        // given
        component.loading = true;
        component.position = 'right';
        fixture.detectChanges();

        const button = getButton();
        const spinner = button.querySelector('.spinner-border');

        // when
        // change detection already triggered above

        // then
        expect(button.disabled).toBe(true);
        expect(spinner).toBeTruthy();
        expect(button.lastElementChild).toBe(spinner);
    });

    it('Method ngOnChanges SHOULD remove spinner WHEN loading is deactivated', () => {
        // given
        component.loading = true;
        fixture.detectChanges();

        // when
        component.loading = false;
        fixture.detectChanges();

        const button = getButton();
        const spinner = button.querySelector('.spinner-border');

        // then
        expect(button.disabled).toBe(false);
        expect(spinner).toBeNull();
    });
});

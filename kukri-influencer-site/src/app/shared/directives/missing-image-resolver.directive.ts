import { Directive, ElementRef, HostBinding, HostListener, Renderer2 } from '@angular/core';

@Directive( {
    selector: '[missingImageResolver]',
})

export class MissingImageResolverDirective {
    readonly alternativeSource = 'assets/images/no-image.png';

    constructor( private renderer: Renderer2, private el: ElementRef ) {
    }

    @HostListener( 'error' )
    updateSource() {
        this.renderer.setAttribute( this.el.nativeElement, 'src', this.alternativeSource );
        this.renderer.addClass(this.el.nativeElement, 'missing-image');
    }
}

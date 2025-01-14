import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive( {
    selector: '[draggableScroll]'
} )
export class DraggableScrollDirective {
    private isDown = false;
    private startX = 0;
    private scrollLeft = 0;
    private momentum = 0;
    private animationFrameId: any;
    private inertiaTimeout: any;

    constructor( private el: ElementRef, private renderer: Renderer2 ) {
        this.renderer.setStyle( this.el.nativeElement, 'overflow', 'hidden' );
        this.renderer.setStyle( this.el.nativeElement, 'scrollbar-width', 'none' );
        this.renderer.setStyle( this.el.nativeElement, '-ms-overflow-style', 'none' );
        this.renderer.setStyle( this.el.nativeElement, 'cursor', 'grab' );
        this.renderer.setStyle( this.el.nativeElement, 'user-select', 'none' );
    }

    @HostListener( 'mousedown', ['$event'] )
    onMouseDown( e: MouseEvent ): void {
        this.isDown = true;
        this.startX = e.pageX - this.el.nativeElement.offsetLeft;
        this.scrollLeft = this.el.nativeElement.scrollLeft;
        this.renderer.setStyle( this.el.nativeElement, 'cursor', 'grabbing' );
        this.momentum = 0;
        cancelAnimationFrame( this.animationFrameId );
        clearTimeout( this.inertiaTimeout );
        this.applyInertia();
    }

    @HostListener( 'mouseleave' )
    onMouseLeave(): void {
        this.isDown = false;
        this.renderer.setStyle( this.el.nativeElement, 'cursor', 'grab' );
    }

    @HostListener( 'mouseup' )
    onMouseUp(): void {
        this.isDown = false;
        this.renderer.setStyle( this.el.nativeElement, 'cursor', 'grab' );
    }

    @HostListener( 'mousemove', ['$event'] )
    onMouseMove( e: MouseEvent ): void {
        if ( !this.isDown ) {
            return;
        }
        e.preventDefault();
        const x = e.pageX - this.el.nativeElement.offsetLeft;
        const walk = (x - this.startX) * 1.5;
        this.momentum = walk;
        this.el.nativeElement.scrollLeft = this.scrollLeft - walk;
    }

    @HostListener( 'wheel', ['$event'] )
    onWheelScroll( e: WheelEvent ): void {
        e.preventDefault();
        const scrollSpeed = 50;
        const delta = e.deltaY > 0 ? scrollSpeed : -scrollSpeed;
        this.momentum += delta;
        this.applyInertia();
    }

    private applyInertia(): void {
        const friction = 0.82;
        const inertiaDuration = 1500;

        const scroll = () => {
            if ( Math.abs( this.momentum ) < 0.5 ) {
                return;
            }
            this.el.nativeElement.scrollLeft -= this.momentum;
            this.momentum *= friction;
            this.animationFrameId = requestAnimationFrame( scroll );
        };

        scroll();
        this.inertiaTimeout = setTimeout( () => {
            cancelAnimationFrame( this.animationFrameId );
        }, inertiaDuration );
    }
}

import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AccessibilityService {
  private renderer: Renderer2;
  private observer: MutationObserver | null = null;

  constructor(private rendererFactory: RendererFactory2) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
    this.initializeAccessibilityFixes();
  }

  private initializeAccessibilityFixes(): void {
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.setupAccessibilityObserver());
      } else {
        this.setupAccessibilityObserver();
      }
    }
  }

  private setupAccessibilityObserver(): void {
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'aria-hidden') {
          const target = mutation.target as HTMLElement;
          this.handleAriaHiddenChange(target);
        }
      });
    });

    this.observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['aria-hidden'],
      subtree: true
    });
  }

  private handleAriaHiddenChange(element: HTMLElement): void {
    if (element.getAttribute('aria-hidden') === 'true') {
      const focusedElement = element.querySelector(':focus') as HTMLElement;
      
      if (focusedElement) {
        this.fixAriaHiddenWithFocus(element, focusedElement);
      }
    }
  }

  private fixAriaHiddenWithFocus(container: HTMLElement, focusedElement: HTMLElement): void {
    const originalAriaHidden = container.getAttribute('aria-hidden');
    
    this.renderer.removeAttribute(container, 'aria-hidden');
    
    const restoreAriaHidden = () => {
      setTimeout(() => {
        const currentFocus = document.activeElement;
        if (!container.contains(currentFocus)) {
          if (originalAriaHidden) {
            this.renderer.setAttribute(container, 'aria-hidden', originalAriaHidden);
          }
        }
      }, 0);
    };

    focusedElement.addEventListener('blur', restoreAriaHidden, { once: true });
    
    container.addEventListener('focusout', (event) => {
      const relatedTarget = event.relatedTarget as HTMLElement;
      if (!relatedTarget || !container.contains(relatedTarget)) {
        restoreAriaHidden();
      }
    }, { once: true });
  }

  /**
   * Configure dialog to be more accessible
   */
  public configureAccessibleDialog(dialogConfig: any): any {
    return {
      ...dialogConfig,
      ariaModal: true,
      restoreFocus: true,
      autoFocus: 'first-tabbable',
      hasBackdrop: true,
      disableClose: false,
      role: 'dialog'
    };
  }

  /**
   * Clean up the observer when the service is destroyed
   */
  public destroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

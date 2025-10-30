import { Component, EventEmitter, Input, Output, TemplateRef, ViewChild, OnDestroy, ViewContainerRef } from '@angular/core';
import { OverlayRef, Overlay } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import { DownloadOption } from '../../models/download-option.model';

@Component({
  selector: 'app-download-menu',
  templateUrl: './download-menu.component.html',
  styleUrls: ['./download-menu.component.scss']
})
export class DownloadMenuComponent implements OnDestroy {
  @Input() triggerElement: HTMLElement;
  @Input() selectedCount: number = 0;
  @Output() downloadOptionSelected = new EventEmitter<DownloadOption>();

  @ViewChild('downloadMenuTemplate', { static: true }) downloadMenuTemplate: TemplateRef<any>;

  isMenuOpen = false;
  private overlayRef: OverlayRef;

  get downloadOptions(): DownloadOption[] {
    const options: DownloadOption[] = [];

    // Only show "Download Selected" if there are selected campaigns
    if (this.selectedCount > 0) {
      options.push({
        id: 'selected',
        label: 'DOWNLOAD_SELECTED',
        icon: 'download',
        description: 'DOWNLOAD_SELECTED_DESCRIPTION',
        descriptionParams: { count: this.selectedCount }
      });
    }

    // Always show "Download All"
    options.push({
      id: 'all',
      label: 'DOWNLOAD_ALL',
      icon: 'attach_email',
      description: 'DOWNLOAD_ALL_DESCRIPTION'
    });

    return options;
  }

  constructor(
    private overlay: Overlay,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnDestroy(): void {
    this.closeMenu();
  }

  /**
   * Public method to toggle the menu
   * Called from parent component
   */
  toggle(): void {
    if (this.isMenuOpen) {
      this.closeMenu();
    } else {
      this.open();
    }
  }

  /**
   * Public method to open the menu
   */
  open(): void {
    this.openMenu();
  }

  openMenu(): void {
    if (!this.triggerElement) {
      console.warn('DownloadMenuComponent: Trigger element is not set');
      return;
    }

    if (!this.downloadMenuTemplate) {
      console.error('DownloadMenuComponent: Download menu template is not available');
      return;
    }

    this.overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position()
        .flexibleConnectedTo(this.triggerElement)
        .withPositions([
          {
            originX: 'end',
            originY: 'bottom',
            overlayX: 'end',
            overlayY: 'top',
            offsetY: 8
          }
        ]),
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop'
    });

    const portal = new TemplatePortal(this.downloadMenuTemplate, this.viewContainerRef);
    this.overlayRef.attach(portal);
    this.isMenuOpen = true;

    // Close menu when backdrop is clicked
    this.overlayRef.backdropClick().subscribe(() => {
      this.closeMenu();
    });
  }

  closeMenu(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
    this.isMenuOpen = false;
  }

  onOptionClick(option: DownloadOption): void {
    if (option.disabled) {
      return;
    }

    this.downloadOptionSelected.emit(option);
    this.closeMenu();
  }
}
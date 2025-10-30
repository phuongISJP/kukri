import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-download-confirmation-modal',
  templateUrl: './download-confirmation-modal.component.html',
  styleUrls: ['./download-confirmation-modal.component.scss']
})
export class DownloadConfirmationModalComponent {
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  modalTitle: string = '';
  email: string = '';

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    this.modalTitle = data?.modalTitle || '';
    this.email = data?.email || '';
  }

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}

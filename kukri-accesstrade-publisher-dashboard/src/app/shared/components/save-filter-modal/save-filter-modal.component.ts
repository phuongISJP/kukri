import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { FilterTab } from '../filter-tabs/filter-tabs.component';

export interface SaveFilterModalData {
  selectedFilters: FilterTab[];
  onSave: () => Promise<void>;
}

@Component({
  selector: 'app-save-filter-modal',
  templateUrl: './save-filter-modal.component.html',
  styleUrls: ['./save-filter-modal.component.scss']
})
export class SaveFilterModalComponent {
  isLoading = false;
  error: string | null = null;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: SaveFilterModalData,
    public dialogRef: MatDialogRef<SaveFilterModalComponent>,
  ) { }

  onClose() {
    this.dialogRef.close(false);
  }

  async onSave() {
    if (this.isLoading) return;
    
    this.isLoading = true;
    this.error = null;

    try {
      await this.data.onSave();
      this.dialogRef.close(true);
    } catch (error) {
      this.error = 'Failed to save filter preferences. Please try again.';
      console.error('Error saving filter preferences:', error);
    } finally {
      this.isLoading = false;
    }
  }

  get selectedFiltersCount(): number {
    return this.data.selectedFilters?.length || 0;
  }

  get hasSelectedFilters(): boolean {
    return this.selectedFiltersCount > 0;
  }
}

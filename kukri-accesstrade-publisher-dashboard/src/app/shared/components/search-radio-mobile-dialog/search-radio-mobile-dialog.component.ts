import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';

import { ItemGroup } from '../../models';

export interface SearchRadioMobileDialogData {
  selectorName: string;
  itemGroups: ItemGroup[];
  selectedItemGroup: ItemGroup;
  isShowSearchBox: boolean;
  placeholder: string;
}

@Component({
  selector: 'app-search-radio-mobile-dialog',
  templateUrl: './search-radio-mobile-dialog.component.html',
  styleUrls: ['./search-radio-mobile-dialog.component.scss']
})
export class SearchRadioMobileDialogComponent implements OnInit {
  itemGroups: ItemGroup[] = [];

  searchRadioForm: FormGroup;

  get keywordFormControl(): FormControl {
    return this.searchRadioForm && this.searchRadioForm.controls['keyword'] as FormControl;
  }

  get itemGroupFormControl(): FormControl {
    return this.searchRadioForm && this.searchRadioForm.controls['itemGroup'] as FormControl;
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: SearchRadioMobileDialogData,
    public dialogRef: MatDialogRef<SearchRadioMobileDialogComponent>,
    private readonly formBuilder: FormBuilder,
  ) {
    this.itemGroups = !!this.data.itemGroups
      ? this.data.itemGroups.map(itemGroup => new ItemGroup(itemGroup.name, itemGroup.value))
      : [];
  }

  ngOnInit() {
    this._buildForm();
    this.dialogRef.beforeClosed().subscribe(() => this.onClose());
  }

  isShowItemGroup(itemGroup: ItemGroup): boolean {
    if (!itemGroup || !itemGroup.name) {
      return false;
    }
    return itemGroup.name.toLowerCase().includes(this.keywordFormControl.value.toLowerCase());
  }

  onReset() {
    this.searchRadioForm.patchValue({
      keyword: '',
      itemGroup: this.itemGroups[0].value,
    }, { emitEvent: false });
  }

  onClose() {
    const selectedItemGroup = this.itemGroups.find(itemGroup => itemGroup.value = this.itemGroupFormControl.value);
    this.dialogRef.close(new ItemGroup(selectedItemGroup.value.toString(), selectedItemGroup.value));
  }

  private _buildForm() {
    this.searchRadioForm = this.formBuilder.group({
      keyword: this.formBuilder.control(''),
      itemGroup: this.formBuilder.control(this.data.selectedItemGroup.value),
    });
  }
}

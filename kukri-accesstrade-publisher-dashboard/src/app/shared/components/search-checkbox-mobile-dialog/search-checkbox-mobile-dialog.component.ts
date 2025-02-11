import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import { ItemGroup } from '../../models';
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

export interface SearchCheckboxMobileDialogData {
  selectorName: string;
  itemGroups: ItemGroup[];
  isShowSearchBox: boolean;
  isShowSelectedItemGroup: boolean;
  placeholder: string;
}

@Component({
  selector: 'app-search-checkbox-mobile-dialog',
  templateUrl: './search-checkbox-mobile-dialog.component.html',
  styleUrls: ['./search-checkbox-mobile-dialog.component.scss']
})
export class SearchCheckboxMobileDialogComponent implements OnInit {

  searchCheckboxForm: UntypedFormGroup;
  selectedItemGroups: ItemGroup[];

  get keywordFormControl(): UntypedFormControl {
    return this.searchCheckboxForm && this.searchCheckboxForm.controls['keyword'] as UntypedFormControl;
  }

  get itemGroupsFormArray(): UntypedFormArray {
    return this.searchCheckboxForm && this.searchCheckboxForm.controls['itemGroups'] as UntypedFormArray;
  }

  get isDisabledClearAllButton() {
    if (!this.keywordFormControl || !this.itemGroupsFormArray || !this.itemGroupsFormArray.value) {
      return true;
    }
    const flattenItems = this.itemGroupsFormArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    return !this.keywordFormControl.value && flattenItems.every(i => !i.checked);
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: SearchCheckboxMobileDialogData,
    public dialogRef: MatDialogRef<SearchCheckboxMobileDialogComponent>,
    private readonly formBuilder: UntypedFormBuilder,
  ) { }

  ngOnInit() {
    this._buildForm();
    this.updateSelectedItemGroups();
    this.itemGroupsFormArray.valueChanges.subscribe(() => {
      this.updateSelectedItemGroups();
    });
    this.dialogRef.beforeClosed().subscribe(() => this.onClose());
  }

  updateSelectedItemGroups() {
    if (!this.itemGroupsFormArray || !this.itemGroupsFormArray.value) {
      this.selectedItemGroups = [];
    }
    const flattenItems = this.itemGroupsFormArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    this.selectedItemGroups = flattenItems.filter(i => i.checked).map(i => ({
      name: i.name,
      value: i.value,
      checked: i.checked,
    }));
  }

  onReset() {
    const itemGroupsFormArrayValue = this.data.itemGroups && this.data.itemGroups.length > 0
      ? this.data.itemGroups.map(category => {
        const campaignCategoryItemsFormArray = category.items && category.items.length > 0
          ? category.items.map(categoryItem => {
            return {
              name: categoryItem.name,
              value: categoryItem.value,
              checked: false,
            };
          })
          : [];
        return {
          name: category.name,
          value: category.value,
          checked: false,
          items: campaignCategoryItemsFormArray,
        };
      })
      : [];
    this.searchCheckboxForm.patchValue({
      keyword: '',
      itemGroups: itemGroupsFormArrayValue,
    }, { emitEvent: false });
    this.updateSelectedItemGroups();
  }

  onClose() {
    this.dialogRef.close(this.selectedItemGroups);
  }

  onRemoveSelectedItemGroup(selectedItem: ItemGroup) {
    const itemGroupsFormArrayValue = this.itemGroupsFormArray.value.length > 0
      ? this.itemGroupsFormArray.value.map(itemGroup => {
          const subItemGroupsFormArrayValue = itemGroup.items && itemGroup.items.length > 0
            ? itemGroup.items.map(subItemGroup => {
              return {
                name: subItemGroup.name,
                value: subItemGroup.value,
                checked: subItemGroup.value != selectedItem.value ? subItemGroup.checked : false,
              };
            })
            : [];
          return {
            name: itemGroup.name,
            value: itemGroup.value,
            checked: itemGroup.value != selectedItem.value ? itemGroup.checked : false,
            items: subItemGroupsFormArrayValue,
          };
        })
      : [];
    this.searchCheckboxForm.patchValue({
      keyword: this.keywordFormControl.value,
      itemGroups: itemGroupsFormArrayValue,
    }, { emitEvent: false });
    this.updateSelectedItemGroups();
  }

  isShowItemGroup(formGroup: UntypedFormGroup): boolean {
    if (!formGroup || !formGroup.value) {
      return false;
    }
    const isIncludedKeyword = formGroup.value.name.toLowerCase().includes(this.keywordFormControl.value.toLowerCase());
    const hasSubItemIncludingKeyword = formGroup.value.items
      && formGroup.value.items.some(i => i.name.toLowerCase().includes(this.keywordFormControl.value.toLowerCase()));
    return isIncludedKeyword || hasSubItemIncludingKeyword;
  }

  isShowSubItemGroup(formGroup: UntypedFormGroup, subFormGroup: UntypedFormGroup): boolean {
    if (!formGroup || !formGroup.value) {
      return false;
    }
    const isIncludedKeyword = subFormGroup.value.name.toLowerCase().includes(this.keywordFormControl.value.toLowerCase());
    const hasParentIncludingKeyword = formGroup.value.name.toLowerCase().includes(this.keywordFormControl.value.toLowerCase());
    return isIncludedKeyword || hasParentIncludingKeyword;
  }

  private _buildForm() {
    const itemGroupFormControls = this.data.itemGroups && this.data.itemGroups.length > 0
      ? this.data.itemGroups.map(itemGroup => {
          const subItemGroupFormControls = itemGroup.items && itemGroup.items.length > 0
            ? itemGroup.items.map(subItemGroup => {
              return this.formBuilder.group({
                name: subItemGroup.name,
                value: subItemGroup.value,
                checked: subItemGroup.checked,
              });
            })
            : [];
          return this.formBuilder.group({
            name: itemGroup.name,
            value: itemGroup.value,
            checked: itemGroup.checked,
            items: this.formBuilder.array(subItemGroupFormControls),
          });
        })
      : [];
    this.searchCheckboxForm = this.formBuilder.group({
      keyword: this.formBuilder.control(''),
      itemGroups: this.formBuilder.array(itemGroupFormControls)
    });
  }
}

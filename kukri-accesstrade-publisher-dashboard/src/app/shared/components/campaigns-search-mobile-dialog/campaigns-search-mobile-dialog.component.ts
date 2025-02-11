import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import { SearchCheckboxMobileDialogComponent } from '../search-checkbox-mobile-dialog/search-checkbox-mobile-dialog.component';
import { ItemGroup } from '../../models';
import { LocalizationService } from '../../services';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from "@angular/material/dialog";

export interface CampaignsSearchMobileDialogData {
  keyword: string;
  campaignCategories: ItemGroup[];
  selectedCampaignCategories: ItemGroup[];
  campaignTypes: ItemGroup[];
  selectedCampaignTypes: ItemGroup[];
  campaignApplications: ItemGroup[];
  selectedCampaignApplications: ItemGroup[];
  countries: ItemGroup[];
  selectedCountries: ItemGroup[];
}

@Component({
  selector: 'app-campaigns-search-mobile-dialog',
  templateUrl: './campaigns-search-mobile-dialog.component.html',
  styleUrls: ['./campaigns-search-mobile-dialog.component.scss']
})
export class CampaignsSearchMobileDialogComponent implements OnInit {

  campaignsSearchForm: UntypedFormGroup;
  isFormChanged = false;

  get keywordFormControl(): UntypedFormControl {
    return this.campaignsSearchForm && this.campaignsSearchForm.controls['keyword'] as UntypedFormControl;
  }

  get campaignCategoriesFormArray(): UntypedFormArray {
    return this.campaignsSearchForm && this.campaignsSearchForm.controls['campaignCategories'] as UntypedFormArray;
  }

  get campaignTypesFormArray(): UntypedFormArray {
    return this.campaignsSearchForm && this.campaignsSearchForm.controls['campaignTypes'] as UntypedFormArray;
  }

  get campaignApplicationsFormArray(): UntypedFormArray {
    return this.campaignsSearchForm && this.campaignsSearchForm.controls['campaignApplications'] as UntypedFormArray;
  }

  get countriesFormArray(): UntypedFormArray {
    return this.campaignsSearchForm && this.campaignsSearchForm.controls['countries'] as UntypedFormArray;
  }

  get campaignCategoriesPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.campaignCategoriesFormArray);
  }

  get campaignTypesPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.campaignTypesFormArray);
  }

  get campaignApplicationsPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.campaignApplicationsFormArray);
  }

  get countriesPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.countriesFormArray);
  }

  get isEmptyForm() {
    const localizedAll = this.localizationService.localize('All');
    return !this.keywordFormControl.value
      && (this.campaignCategoriesPlaceholder === localizedAll)
      && (this.campaignTypesPlaceholder === localizedAll)
      && (this.campaignApplicationsPlaceholder === localizedAll)
      && (this.countriesPlaceholder === localizedAll);
  }

  get isDisabledClearAllButton() {
    return this.isEmptyForm;
  }

  get isDisabledSearchButton() {
    return !this.isFormChanged || (this.isEmptyForm && !this.isFormChanged);
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: CampaignsSearchMobileDialogData,
    public dialogRef: MatDialogRef<CampaignsSearchMobileDialogComponent>,
    private readonly dialog: MatDialog,
    private readonly formBuilder: UntypedFormBuilder,
    private readonly localizationService: LocalizationService,
  ) { }

  ngOnInit() {
    this._buildForm();
  }

  onOpenSearchBoxMobileDialog(
    selectorName: string,
    formArray: UntypedFormArray,
    isShowSearchBox: boolean,
    isShowSelectedItemGroup: boolean,
  ) {
    const heightConfig = isShowSearchBox ? { height: '80%' } : { maxHeight: '80%' };
    const dialogConfig = {
      data: {
        selectorName,
        itemGroups: formArray.value,
        isShowSearchBox,
        isShowSelectedItemGroup,
      },
      width: '100%',
      maxWidth: '100%',
      ...heightConfig,
      position: {
        bottom: '0px',
      },
    };
    this.dialog.open(SearchCheckboxMobileDialogComponent, dialogConfig).afterClosed().subscribe(selectedItemGroups => {
      if (selectedItemGroups) {
        formArray.patchValue(this._getItemGroupsFormArrayValue(formArray, selectedItemGroups), { emitEvent: false });
        this.isFormChanged = true;
      }
    });
  }

  onReset() {
    this.campaignsSearchForm.patchValue({
      keyword: '',
      campaignCategories: this._getResetItemGroupsFormArrayValue(this.data.campaignCategories),
      campaignTypes: this._getResetItemGroupsFormArrayValue(this.data.campaignTypes),
      campaignApplications: this._getResetItemGroupsFormArrayValue(this.data.campaignApplications),
      countries: this._getResetItemGroupsFormArrayValue(this.data.countries),
    }, { emitEvent: false });
    this.isFormChanged = true;
  }

  onSubmit() {
    this.dialogRef.close({
      keyword: this.keywordFormControl.value,
      selectedCampaignCategories: this._getSelectedItemGroups(this.campaignCategoriesFormArray),
      selectedCampaignTypes: this._getSelectedItemGroups(this.campaignTypesFormArray),
      selectedCampaignApplications: this._getSelectedItemGroups(this.campaignApplicationsFormArray),
      selectedCountries: this._getSelectedItemGroups(this.countriesFormArray),
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  onClearKeyword() {
    this.keywordFormControl.patchValue('', { emitEvent: false });
    this.isFormChanged = true;
  }

  private _buildForm(): void {
    this.campaignsSearchForm = this.formBuilder.group({
      keyword: this.formBuilder.control(this.data.keyword),
      campaignCategories: this.formBuilder.array(
        this._getItemGroupsFormArray(this.data.campaignCategories, this.data.selectedCampaignCategories),
      ),
      campaignTypes: this.formBuilder.array(
        this._getItemGroupsFormArray(this.data.campaignTypes, this.data.selectedCampaignTypes),
      ),
      campaignApplications: this.formBuilder.array(
        this._getItemGroupsFormArray(this.data.campaignApplications, this.data.selectedCampaignApplications),
      ),
      countries: this.formBuilder.array(
        this._getItemGroupsFormArray(this.data.countries, this.data.selectedCountries),
      ),
    });

    this.keywordFormControl.valueChanges.subscribe(() => this.isFormChanged = true);
  }

  private _getItemGroupsFormArray(itemGroups: ItemGroup[], selectedItemGroups: ItemGroup[]): UntypedFormGroup[] {
    return itemGroups && itemGroups.length > 0
      ? itemGroups.map(itemGroup => {
          const subItemGroupFormControls = itemGroup.items && itemGroup.items.length > 0
            ? itemGroup.items.map(subItemGroup => {
                return this.formBuilder.group({
                  name: subItemGroup.name,
                  value: subItemGroup.value,
                  checked: selectedItemGroups.some(selectedItemGroup => selectedItemGroup.value == subItemGroup.value),
                });
              })
            : [];
          return this.formBuilder.group({
            name: itemGroup.name,
            value: itemGroup.value,
            checked: selectedItemGroups.some(selectedItemGroup => selectedItemGroup.value == itemGroup.value),
            items: this.formBuilder.array(subItemGroupFormControls),
          });
        })
      : [];
  }

  private _getItemGroupsFormArrayValue(formArray: UntypedFormArray, selectedItemGroups: ItemGroup[]): UntypedFormGroup[] {
    return formArray.value.length > 0
      ? formArray.value.map(itemGroup => {
        const subFormArray = itemGroup.items && itemGroup.items.length > 0
          ? itemGroup.items.map(subItemGroup => {
            return {
              name: subItemGroup.name,
              value: subItemGroup.value,
              checked: selectedItemGroups.some(selectedItemGroup => selectedItemGroup.value == subItemGroup.value),
            };
          })
          : [];
        return {
          name: itemGroup.name,
          value: itemGroup.value,
          checked: selectedItemGroups.some(selectedItemGroup => selectedItemGroup.value == itemGroup.value),
          items: subFormArray,
        };
      })
      : [];
  }

  private _getItemGroupsPlaceholder(formArray: UntypedFormArray): string {
    if (!formArray || !formArray.value) {
      return this.localizationService.localize('All');
    }
    const flattenItems = formArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    return flattenItems.filter(i => i.checked).map(i => this.localizationService.localize(i.name)).join(', ')
      || this.localizationService.localize('All');
  }

  private _getSelectedItemGroups(formArray: UntypedFormArray): ItemGroup[] {
    if (!formArray || !formArray.value) {
      return [];
    }
    const flattenItems = formArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    return flattenItems.filter(i => i.checked).map(i => ({
      name: i.name,
      value: i.value,
      checked: i.checked,
    }));
  }

  private _getResetItemGroupsFormArrayValue(itemGroups: ItemGroup[]): ItemGroup[] {
    return itemGroups && itemGroups.length > 0
      ? itemGroups.map(itemGroup => {
        const subItemGroupsFormArrayValue = itemGroup.items && itemGroup.items.length > 0
          ? itemGroup.items.map(subItemGroup => {
              return {
                name: subItemGroup.name,
                value: subItemGroup.value,
                checked: false,
              };
            })
          : [];
        return {
          name: itemGroup.name,
          value: itemGroup.value,
          checked: false,
          items: subItemGroupsFormArrayValue,
        };
      })
      : [];
  }
}

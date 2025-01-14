import { Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material';

import { LocalizationService, MomentService } from '../../services';
import { SearchCheckboxMobileDialogComponent } from '../search-checkbox-mobile-dialog/search-checkbox-mobile-dialog.component';
import { ItemGroup } from '../../models';
import { SearchRadioMobileDialogComponent } from '../search-radio-mobile-dialog/search-radio-mobile-dialog.component';
import { conversionStatus, defaultPeriodForDailyReport, periodBase } from '../../constants';

export interface ConversionReportSearchMobileDialogData {
  campaigns: ItemGroup[];
  selectedCampaigns: ItemGroup[];
  dateTypes: ItemGroup[];
  selectedDateType: ItemGroup;
  conversionStatuses: ItemGroup[];
  selectedConversionStatus: ItemGroup;
  fromDate: string;
  toDate: string;
  invoiceNumber: string;
  isFirstLoad: boolean;
}

@Component({
  selector: 'app-conversion-report-search-mobile-dialog',
  templateUrl: './conversion-report-search-mobile-dialog.component.html',
  styleUrls: ['./conversion-report-search-mobile-dialog.component.scss']
})
export class ConversionReportSearchMobileDialogComponent  implements OnInit {

  conversionReportSearchForm: FormGroup;
  isFormChanged = false;
  fromDate: string;
  toDate: string;

  periodBase = periodBase;

  get campaignsFormArray(): FormArray {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['campaigns'] as FormArray;
  }

  get dateTypeFormControl(): FormControl {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['dateType'] as FormControl;
  }

  get fromDateFormControl(): FormControl {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['fromDate'] as FormControl;
  }

  get toDateFormControl(): FormControl {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['toDate'] as FormControl;
  }

  get conversionStatusFormControl(): FormControl {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['conversionStatus'] as FormControl;
  }

  get invoiceNumberFormControl(): FormControl {
    return this.conversionReportSearchForm && this.conversionReportSearchForm.controls['invoiceNumber'] as FormControl;
  }

  get campaignsPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.campaignsFormArray);
  }

  get dateTypePlaceholder(): string {
    return this.localizationService.localize(this.dateTypeFormControl.value);
  }

  get conversionStatusPlaceholder(): string {
    return this.localizationService.localize(this.conversionStatusFormControl.value);
  }

  get isDefaultAdvancedForm() {
    if (this.dateTypeFormControl.value !== periodBase.paidDate) {
      return this.dateTypeFormControl.value === periodBase.conversionDate
        && this.fromDateFormControl.value === this.momentService.getDateDaysBefore(defaultPeriodForDailyReport)
        && this.toDateFormControl.value === this.momentService.getDateToday()
        && this.conversionStatusFormControl.value === conversionStatus.approved;
    }
    return this.dateTypeFormControl.value === periodBase.conversionDate
      && this.fromDateFormControl.value === this.momentService.getDateDaysBefore(defaultPeriodForDailyReport)
      && this.toDateFormControl.value === this.momentService.getDateToday()
      && this.invoiceNumberFormControl.value === '';
  }

  get isDisabledClearAllButton() {
    return this.isDefaultAdvancedForm;
  }

  get isDisabledSearchButton() {
    return !this.data.isFirstLoad && !this.isFormChanged || (this.isDefaultAdvancedForm && !this.isFormChanged);
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ConversionReportSearchMobileDialogData,
    public dialogRef: MatDialogRef<ConversionReportSearchMobileDialogComponent>,
    private readonly dialog: MatDialog,
    private readonly formBuilder: FormBuilder,
    private readonly localizationService: LocalizationService,
    private readonly momentService: MomentService,
  ) { }

  ngOnInit() {
    this._buildForm();
    this.fromDate = this.data.fromDate;
    this.toDate = this.data.toDate;
  }

  onOpenCheckboxSearchBoxMobileDialog(
    selectorName: string,
    formArray: FormArray,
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
        placeholder: 'Campaign Name',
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

  onOpenRadioSearchBoxMobileDialog(
    selectorName: string,
    itemGroups: ItemGroup[],
    formControl: FormControl,
    isShowSearchBox: boolean,
  ) {
    const heightConfig = isShowSearchBox ? { height: '80%' } : { maxHeight: '80%' };
    const dialogConfig = {
      data: {
        selectorName,
        itemGroups,
        selectedItemGroup: new ItemGroup(formControl.value, formControl.value),
        isShowSearchBox,
      },
      autoFocus: false,
      width: '100%',
      maxWidth: '100%',
      ...heightConfig,
      position: {
        bottom: '0px',
      },
    };
    this.dialog.open(SearchRadioMobileDialogComponent, dialogConfig).afterClosed().subscribe(selectedItemGroup => {
      if (selectedItemGroup) {
        formControl.patchValue(selectedItemGroup.value, { emitEvent: false });
        this.isFormChanged = true;
      }
    });
  }

  onPeriodChanged(event: any) {
    this.fromDateFormControl.patchValue(event.fromDate, { emitEvent: false });
    this.toDateFormControl.patchValue(event.toDate, { emitEvent: false });
    this.fromDate = event.fromDate;
    this.toDate = event.toDate;
    this.isFormChanged = true;
  }

  onReset() {
    this.conversionReportSearchForm.patchValue({
      campaigns: this._getResetItemGroupsFormArrayValue(this.data.campaigns),
      dateType: periodBase.conversionDate,
      conversionStatus: conversionStatus.approved,
      fromDate: this.momentService.getDateDaysBefore(defaultPeriodForDailyReport),
      toDate: this.momentService.getDateToday(),
      invoiceNumber: '',
    }, { emitEvent: false });
    this.fromDate = this.momentService.getDateDaysBefore(defaultPeriodForDailyReport);
    this.toDate = this.momentService.getDateToday();
    this.isFormChanged = true;
  }

  onSubmit() {
    this.dialogRef.close({
      selectedCampaigns: this._getSelectedItemGroups(this.campaignsFormArray),
      selectedDateType: new ItemGroup(this.dateTypeFormControl.value, this.dateTypeFormControl.value),
      selectedConversionStatus: new ItemGroup(this.conversionStatusFormControl.value, this.conversionStatusFormControl.value),
      fromDate: this.fromDateFormControl.value,
      toDate: this.toDateFormControl.value,
      invoiceNumber: this.invoiceNumberFormControl.value,
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  private _buildForm(): void {
    this.conversionReportSearchForm = this.formBuilder.group({
      campaigns: this.formBuilder.array(
        this._getItemGroupsFormArray(this.data.campaigns, this.data.selectedCampaigns),
      ),
      dateType: this.formBuilder.control(this.data.selectedDateType.value),
      fromDate: this.formBuilder.control(this.data.fromDate),
      toDate: this.formBuilder.control(this.data.toDate),
      conversionStatus: this.formBuilder.control(this.data.selectedConversionStatus.value),
      invoiceNumber: this.formBuilder.control(this.data.invoiceNumber),
    });
  }

  private _getItemGroupsFormArray(itemGroups: ItemGroup[], selectedItemGroups: ItemGroup[]): FormGroup[] {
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

  private _getItemGroupsFormArrayValue(formArray: FormArray, selectedItemGroups: ItemGroup[]): FormGroup[] {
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

  private _getItemGroupsPlaceholder(formArray: FormArray): string {
    if (!formArray || !formArray.value) {
      return this.localizationService.localize('Campaign Name');
    }
    const flattenItems = formArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    return flattenItems.filter(i => i.checked).map(i => this.localizationService.localize(i.name)).join(', ')
      || this.localizationService.localize('Campaign Name');
  }

  private _getSelectedItemGroups(formArray: FormArray): ItemGroup[] {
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

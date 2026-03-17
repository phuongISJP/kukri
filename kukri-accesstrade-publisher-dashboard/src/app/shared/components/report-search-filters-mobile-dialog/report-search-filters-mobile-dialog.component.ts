import { Component, Inject, OnInit } from "@angular/core";
import {
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
} from "@angular/forms";
import { forkJoin } from "rxjs";

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import {
  conversionStatus,
  defaultPeriodForDailyReport,
  periodBase,
} from "../../constants";
import { ItemGroup } from "../../models";
import {
  CountryService,
  LocalizationService,
  MomentService,
} from "../../services";
import { SearchCheckboxMobileDialogComponent } from "../search-checkbox-mobile-dialog/search-checkbox-mobile-dialog.component";
import { SearchRadioMobileDialogComponent } from "../search-radio-mobile-dialog/search-radio-mobile-dialog.component";

export interface ReportSearchFiltersMobileDialogData {
  campaigns: ItemGroup[];
  // selectedCampaigns: ItemGroup[];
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
  selector: "app-report-search-filters-mobile-dialog",
  templateUrl: "./report-search-filters-mobile-dialog.component.html",
  styleUrls: ["./report-search-filters-mobile-dialog.component.scss"],
})
export class ReportSearchFiltersMobileDialogComponent implements OnInit {
  reportSearchFiltersForm: UntypedFormGroup;
  isFormChanged = false;
  fromDate: string;
  toDate: string;

  periodBase = periodBase;

  isPendingAndApprovedForMerchantPayment = false;
  isMerchantPaymentApproved = false;
  isSelectedCampaignsChanged = false;
  isAdvancedFormChanged = false;
  isFirstLoad = true;

  dynamicConversionStatuses: ItemGroup[] = [];

  get campaignsFormArray(): UntypedFormArray {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls["campaigns"] as UntypedFormArray)
    );
  }

  get dateTypeFormControl(): UntypedFormControl {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls["dateType"] as UntypedFormControl)
    );
  }

  get fromDateFormControl(): UntypedFormControl {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls["fromDate"] as UntypedFormControl)
    );
  }

  get toDateFormControl(): UntypedFormControl {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls["toDate"] as UntypedFormControl)
    );
  }

  get conversionStatusFormControl(): UntypedFormControl {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls[
        "conversionStatus"
      ] as UntypedFormControl)
    );
  }

  get invoiceNumberFormControl(): UntypedFormControl {
    return (
      this.reportSearchFiltersForm &&
      (this.reportSearchFiltersForm.controls[
        "invoiceNumber"
      ] as UntypedFormControl)
    );
  }

  get campaignsPlaceholder(): string {
    return this._getItemGroupsPlaceholder(this.campaignsFormArray);
  }

  get dateTypePlaceholder(): string {
    return this.localizationService.localize(this.dateTypeFormControl.value);
  }

  get conversionStatusPlaceholder(): string {
    return this.localizationService.localize(
      this.conversionStatusFormControl.value,
    );
  }

  get isDefaultAdvancedForm() {
    if (this.dateTypeFormControl.value !== periodBase.paidDate) {
      return (
        this.dateTypeFormControl.value === periodBase.conversionDate &&
        this.fromDateFormControl.value ===
          this.momentService.getDateDaysBefore(defaultPeriodForDailyReport) &&
        this.toDateFormControl.value === this.momentService.getDateToday() &&
        this.conversionStatusFormControl.value === conversionStatus.all &&
        this._getSelectedItemGroups(this.campaignsFormArray).length === 0
      );
    }
    return (
      this.dateTypeFormControl.value === periodBase.conversionDate &&
      this.fromDateFormControl.value ===
        this.momentService.getDateDaysBefore(defaultPeriodForDailyReport) &&
      this.toDateFormControl.value === this.momentService.getDateToday() &&
      this.invoiceNumberFormControl.value === ""
    );
  }

  get isDisabledClearAllButton() {
    return this.isDefaultAdvancedForm;
  }

  get isDisabledSearchButton() {
    return (
      !this.isFirstLoad &&
      !this.isAdvancedFormChanged &&
      !this.isSelectedCampaignsChanged
    );
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ReportSearchFiltersMobileDialogData,
    public dialogRef: MatDialogRef<ReportSearchFiltersMobileDialogComponent>,
    private readonly dialog: MatDialog,
    private readonly formBuilder: UntypedFormBuilder,
    private readonly localizationService: LocalizationService,
    private readonly momentService: MomentService,
    private readonly countryService: CountryService,
  ) {}

  ngOnInit() {
    this.isFirstLoad = this.data.isFirstLoad;
    this.initConversionStatusFlags();
    this._buildForm();
    this.fromDate = this.data.fromDate;
    this.toDate = this.data.toDate;
  }

  onOpenCheckboxSearchBoxMobileDialog(
    selectorName: string,
    formArray: UntypedFormArray,
    isShowSearchBox: boolean,
    isShowSelectedItemGroup: boolean,
  ) {
    const heightConfig = isShowSearchBox
      ? { height: "80%" }
      : { maxHeight: "80%" };
    const dialogConfig = {
      data: {
        selectorName,
        itemGroups: formArray.value,
        isShowSearchBox,
        isShowSelectedItemGroup,
        placeholder: "Campaign Name",
      },
      width: "100%",
      maxWidth: "100%",
      ...heightConfig,
      position: {
        bottom: "0px",
      },
    };
    this.dialog
      .open(SearchCheckboxMobileDialogComponent, dialogConfig)
      .afterClosed()
      .subscribe((selectedItemGroups) => {
        if (selectedItemGroups) {
          formArray.patchValue(
            this._getItemGroupsFormArrayValue(formArray, selectedItemGroups),
            { emitEvent: false },
          );
          this.isFormChanged = true;
          this.isSelectedCampaignsChanged = true;
        }
      });
  }

  onOpenRadioSearchBoxMobileDialog(
    selectorName: string,
    itemGroups: ItemGroup[],
    formControl: UntypedFormControl,
    isShowSearchBox: boolean,
  ) {
    const actualItemGroups =
      selectorName === "Status" ? this.dynamicConversionStatuses : itemGroups;

    const heightConfig = isShowSearchBox
      ? { height: "80%" }
      : { maxHeight: "80%" };
    const dialogConfig = {
      data: {
        selectorName,
        itemGroups: actualItemGroups,
        selectedItemGroup: new ItemGroup(formControl.value, formControl.value),
        isShowSearchBox,
      },
      autoFocus: false,
      width: "100%",
      maxWidth: "100%",
      ...heightConfig,
      position: {
        bottom: "0px",
      },
    };
    this.dialog
      .open(SearchRadioMobileDialogComponent, dialogConfig)
      .afterClosed()
      .subscribe((selectedItemGroup) => {
        if (selectedItemGroup) {
          const previousValue = formControl.value;
          formControl.patchValue(selectedItemGroup.value, { emitEvent: false });

          if (
            selectorName === "Date Type" &&
            previousValue !== selectedItemGroup.value
          ) {
            this.onDateTypeChanged(selectedItemGroup);
          }

          if (selectorName === "Status") {
            this.onConversionStatusChanged(selectedItemGroup.value);
          }

          this.isFormChanged = true;
          this.isAdvancedFormChanged = true;
        }
      });
  }

  onPeriodChanged(event: any) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;

    this.fromDateFormControl.patchValue(event.fromDate, { emitEvent: false });
    this.toDateFormControl.patchValue(event.toDate, { emitEvent: false });
    this.fromDate = event.fromDate;
    this.toDate = event.toDate;
    this.isFormChanged = true;
  }

  onReset() {
    this.isAdvancedFormChanged = true;
    this.isSelectedCampaignsChanged = true;

    this.reportSearchFiltersForm.patchValue(
      {
        campaigns: this._getResetItemGroupsFormArrayValue(this.data.campaigns),
        dateType: periodBase.conversionDate,
        conversionStatus: conversionStatus.all,
        fromDate: this.momentService.getDateDaysBefore(
          defaultPeriodForDailyReport,
        ),
        toDate: this.momentService.getDateToday(),
        invoiceNumber: "",
      },
      { emitEvent: false },
    );
    this.fromDate = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport,
    );
    this.toDate = this.momentService.getDateToday();

    this.changeConversionStatusSelector();

    this.isFormChanged = true;
  }

  onSubmit() {
    this.dialogRef.close({
      selectedCampaigns: this._getSelectedItemGroups(this.campaignsFormArray),
      selectedDateType: new ItemGroup(
        this.dateTypeFormControl.value,
        this.dateTypeFormControl.value,
      ),
      selectedConversionStatus: new ItemGroup(
        this.conversionStatusFormControl.value,
        this.conversionStatusFormControl.value,
      ),
      fromDate: this.fromDateFormControl.value,
      toDate: this.toDateFormControl.value,
      invoiceNumber: this.invoiceNumberFormControl.value,
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  onDateTypeChanged(selectedItemGroup: ItemGroup) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;

    this.changeConversionStatusSelector();
    this.resetConversionStatusCheckboxes();
  }

  onConversionStatusChanged(statusValue: string) {
    this.isFirstLoad = false;
    this.isAdvancedFormChanged = true;
  }

  private _buildForm(): void {
    this.reportSearchFiltersForm = this.formBuilder.group({
      campaigns: this.formBuilder.array(
        this._getItemGroupsFormArray(
          this.data.campaigns,
          [],
          // this.data.selectedCampaigns,
        ),
      ),
      dateType: this.formBuilder.control(this.data.selectedDateType.value),
      fromDate: this.formBuilder.control(this.data.fromDate),
      toDate: this.formBuilder.control(this.data.toDate),
      conversionStatus: this.formBuilder.control(
        this.data.selectedConversionStatus.value,
      ),
      invoiceNumber: this.formBuilder.control(this.data.invoiceNumber),
    });
  }

  private _getItemGroupsFormArray(
    itemGroups: ItemGroup[],
    selectedItemGroups: ItemGroup[],
  ): UntypedFormGroup[] {
    return itemGroups && itemGroups.length > 0
      ? itemGroups.map((itemGroup) => {
          const subItemGroupFormControls =
            itemGroup.items && itemGroup.items.length > 0
              ? itemGroup.items.map((subItemGroup) => {
                  return this.formBuilder.group({
                    name: subItemGroup.name,
                    value: subItemGroup.value,
                    checked: selectedItemGroups.some(
                      (selectedItemGroup) =>
                        selectedItemGroup.value == subItemGroup.value,
                    ),
                  });
                })
              : [];
          return this.formBuilder.group({
            name: itemGroup.name,
            value: itemGroup.value,
            checked: selectedItemGroups.some(
              (selectedItemGroup) => selectedItemGroup.value == itemGroup.value,
            ),
            items: this.formBuilder.array(subItemGroupFormControls),
          });
        })
      : [];
  }

  private _getItemGroupsFormArrayValue(
    formArray: UntypedFormArray,
    selectedItemGroups: ItemGroup[],
  ): UntypedFormGroup[] {
    return formArray.value.length > 0
      ? formArray.value.map((itemGroup) => {
          const subFormArray =
            itemGroup.items && itemGroup.items.length > 0
              ? itemGroup.items.map((subItemGroup) => {
                  return {
                    name: subItemGroup.name,
                    value: subItemGroup.value,
                    checked: selectedItemGroups.some(
                      (selectedItemGroup) =>
                        selectedItemGroup.value == subItemGroup.value,
                    ),
                  };
                })
              : [];
          return {
            name: itemGroup.name,
            value: itemGroup.value,
            checked: selectedItemGroups.some(
              (selectedItemGroup) => selectedItemGroup.value == itemGroup.value,
            ),
            items: subFormArray,
          };
        })
      : [];
  }

  private _getItemGroupsPlaceholder(formArray: UntypedFormArray): string {
    if (!formArray || !formArray.value) {
      return this.localizationService.localize("Campaign Name");
    }
    const flattenItems = formArray.value.reduce((flattenArray, item) => {
      flattenArray.push(item);
      if (item.items && Array.isArray(item.items)) {
        flattenArray.push(...item.items);
      }
      return flattenArray;
    }, []);
    return (
      flattenItems
        .filter((i) => i.checked)
        .map((i) => this.localizationService.localize(i.name))
        .join(", ") || this.localizationService.localize("Campaign Name")
    );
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
    return flattenItems
      .filter((i) => i.checked)
      .map((i) => ({
        name: i.name,
        value: i.value,
        checked: i.checked,
      }));
  }

  private _getResetItemGroupsFormArrayValue(
    itemGroups: ItemGroup[],
  ): ItemGroup[] {
    return itemGroups && itemGroups.length > 0
      ? itemGroups.map((itemGroup) => {
          const subItemGroupsFormArrayValue =
            itemGroup.items && itemGroup.items.length > 0
              ? itemGroup.items.map((subItemGroup) => {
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

  private initConversionStatusFlags() {
    forkJoin([
      this.countryService.isPendingFormerchantPayment(),
      this.countryService.isMerchantPaymentApprovedEnable(),
    ]).subscribe(
      ([isPendingAndApprovedForMerchantPayment, isMerchantPaymentApproved]: [
        boolean,
        boolean,
      ]) => {
        this.isPendingAndApprovedForMerchantPayment =
          isPendingAndApprovedForMerchantPayment;
        this.isMerchantPaymentApproved = isMerchantPaymentApproved;

        this.changeConversionStatusSelector();
      },
    );
  }

  private changeConversionStatusSelector() {
    if (this.dateTypeFormControl.value === periodBase.conversionDate) {
      this.changeConversionStatusSelectorForConversionDate();
    } else if (this.dateTypeFormControl.value === periodBase.confirmationDate) {
      this.changeConversionStatusSelectorForConfirmationDate();
      this.changePendingStatusToAll();
    } else if (this.dateTypeFormControl.value === periodBase.paidDate) {
      this.changeConversionStatusSelectorForPaidDate();
    }
  }

  private changeConversionStatusSelectorForConversionDate() {
    this.dynamicConversionStatuses = [];
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.all, conversionStatus.all),
    );
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.dynamicConversionStatuses.push(
        new ItemGroup(
          conversionStatus.approvedAndPendingForMerchant,
          conversionStatus.approvedAndPendingForMerchant,
        ),
      );
    }
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.pending, conversionStatus.pending),
    );
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.rejected, conversionStatus.rejected),
    );
  }

  private changeConversionStatusSelectorForConfirmationDate() {
    this.dynamicConversionStatuses = [];
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.all, conversionStatus.all),
    );
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    if (this.isPendingAndApprovedForMerchantPayment) {
      this.dynamicConversionStatuses.push(
        new ItemGroup(
          conversionStatus.approvedAndPendingForMerchant,
          conversionStatus.approvedAndPendingForMerchant,
        ),
      );
    }
    if (this.isMerchantPaymentApproved) {
      this.dynamicConversionStatuses.push(
        new ItemGroup(
          conversionStatus.merchantPaymentApproved,
          conversionStatus.merchantPaymentApproved,
        ),
      );
    }
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.rejected, conversionStatus.rejected),
    );
  }

  private changeConversionStatusSelectorForPaidDate() {
    this.dynamicConversionStatuses = [];
    this.dynamicConversionStatuses.push(
      new ItemGroup(conversionStatus.approved, conversionStatus.approved),
    );
    this.conversionStatusFormControl.patchValue(conversionStatus.approved, {
      emitEvent: false,
    });
  }

  private changePendingStatusToAll() {
    if (this.conversionStatusFormControl.value === conversionStatus.pending) {
      this.conversionStatusFormControl.patchValue(conversionStatus.all, {
        emitEvent: false,
      });
    }
  }

  private resetConversionStatusCheckboxes() {
    if (this.dateTypeFormControl.value !== periodBase.paidDate) {
      this.invoiceNumberFormControl.patchValue("", { emitEvent: false });
      this.conversionStatusFormControl.patchValue(conversionStatus.approved, {
        emitEvent: false,
      });
    }
  }
}

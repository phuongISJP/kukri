import { AfterViewInit, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { ADDITIONAL_SUB_ID, DeviceService, optionalSubIds, PropertyTabPaths, SiteService, SubId, SubIdGroup } from '../../../../shared';
import { removeError, setControlError } from '../../../../shared/assets/scripts/customized/custom-validate';
import { Subscription } from 'rxjs';
import CHARACTER_ERROR_MESSAGE = ADDITIONAL_SUB_ID.CHARACTER_ERROR_MESSAGE;
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

export interface UpdateSubIdsDialogData {
  siteId: number;
  subIdGroup: SubIdGroup;
  customSubIdsList: SubId[];
}

@Component({
  selector: 'app-update-sub-ids-dialog',
  templateUrl: './update-sub-ids-dialog.component.html',
  styleUrls: [ './update-sub-ids-dialog.component.scss' ]
})
export class UpdateSubIdsDialogComponent implements OnInit, AfterViewInit, OnDestroy {
  tempSubIds: SubId[] = [];
  isUpdating = false;
  isFailed = false;
  optionalSubIdsList: SubId[] = optionalSubIds;
  editTrackingUrlForm: UntypedFormGroup;
  isDuplicateWhenAddNew = false;
  isDuplicateWhenEdit = false;

  isSeeMoreCustomSubIds = false;
  isMobile = false;
  private isMobileSubscription: Subscription;

  protected readonly CHARACTER_ERROR_MESSAGE = CHARACTER_ERROR_MESSAGE;
  protected readonly PropertyTabPaths = PropertyTabPaths;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateSubIdsDialogData,
    private readonly dialogRef: MatDialogRef<UpdateSubIdsDialogComponent>,
    private readonly siteService: SiteService,
    private readonly formBuilder: UntypedFormBuilder,
    private readonly deviceService: DeviceService,
  ) {
  }

  get optionalSubIdsFormArray() {
    return this.editTrackingUrlForm.get('optionalSubIds') as UntypedFormArray;
  }

  get customSubIdsFormArray() {
    return this.editTrackingUrlForm.get('customSubIds') as UntypedFormArray;
  }

  get subIdNameControl() {
    return this.editTrackingUrlForm.get('subIdName');
  }

  get subIdValueControl() {
    return this.editTrackingUrlForm.get('subIdValue');
  }

  get trackingUrl() {
    return this.siteService.generateTrackingUrl(
      this.optionalSubIdsList.concat(this.data.customSubIdsList),
      this.data.subIdGroup.baseTrackingUrl,
    );
  }

  get affiliateLinkPreviewTitle() {
    return this.isMobile ? 'Preview' : 'Affiliate Link Preview';
  }

  ngOnInit() {
    this._buildForm();
    this.editTrackingUrlForm.valueChanges.subscribe(value => this.processUpdateFormValue(value));
    this.customSubIdsFormArray.valueChanges.subscribe(value => this.handleCustomSubIdsFormArray(value));
    this.subIdNameControl.valueChanges.subscribe(value => this.handleSubIdNameControl(value));
  }

  ngAfterViewInit() {
    this.isMobileSubscription = this.deviceService.isMobile$.subscribe(isMobile => {
      this.isMobile = isMobile;
    });
  }

  ngOnDestroy() {
    if (this.isMobileSubscription) {
      this.isMobileSubscription.unsubscribe();
    }
  }

  private _buildForm() {
    this.editTrackingUrlForm = this.formBuilder.group({
      optionalSubIds: this.formBuilder.array([]),
      customSubIds: this.formBuilder.array([]),
      subIdName: this.formBuilder.control('', []),
      subIdValue: this.formBuilder.control('', [])
    });
    this.optionalSubIdsList.forEach((optionalSubId: SubId) => {
      const subId = (this.data.subIdGroup.subIds || []).find(s => s.name === optionalSubId.name);
      const value = subId ? !!subId.value : false;
      this.optionalSubIdsFormArray.push(this.formBuilder.group({
        label: this.formBuilder.control(optionalSubId.label),
        value: this.formBuilder.control(value),
        name: this.formBuilder.control(optionalSubId.name),
      }));
    });
    if (this.data.customSubIdsList.length > 0) {
      this.data.customSubIdsList.forEach((subId: SubId) => {
        this.customSubIdsFormArray.push(this.formBuilder.group({
          label: new UntypedFormControl(subId.name),
          value: new UntypedFormControl(subId.value, [ Validators.required ]),
          name: new UntypedFormControl(subId.name, [ Validators.required ]),
        }));
      });
    }
    this.tempSubIds = this.data.customSubIdsList;
  }

  update() {
    this.isUpdating = true;
    this.isFailed = false;
    const subIdGroup: SubIdGroup = new SubIdGroup();
    let convertedOptionalSubIds: SubId[] = [];
    const optionalSubIdsSelected = this.optionalSubIdsFormArray.value.filter((subId: SubId) => subId.value);
    if (optionalSubIdsSelected.length > 0) {
      convertedOptionalSubIds = optionalSubIdsSelected.map((subId: SubId) => {
        return new SubId(subId.label, '{' + subId.name + '}', subId.name);
      });
    }
    subIdGroup.subIds = convertedOptionalSubIds.concat(this.data.customSubIdsList);
    if (!this.isEditing() && this.editTrackingUrlForm.valid) {
      this.siteService.updateSubIds(this.data.siteId, subIdGroup).subscribe(
        (isUpdated: boolean) => {
          if (isUpdated) {
            this.dialogRef.close({
              subIdGroup,
              customSubIdsList: convertedOptionalSubIds,
            });
          } else {
            this.isFailed = true;
            this.isUpdating = false;
          }
        },
        error => {
          this.isFailed = true;
          this.isUpdating = false;
        }
      );
    }
  }

  addCustomSubId() {
    if (this.subIdNameControl.value && this.subIdValueControl.value && !this.isDuplicateWhenAddNew) {
      const data = {
        label: this.subIdNameControl.value,
        value: this.subIdValueControl.value,
        name: this.subIdNameControl.value
      };
      this.customSubIdsFormArray.push(this.formBuilder.group({
        label: new UntypedFormControl(data.label),
        value: new UntypedFormControl(data.value, [ Validators.required ]),
        name: new UntypedFormControl(data.name, [ Validators.required ]),
      }));
      this.tempSubIds.push(new SubId(data.label, data.value, data.name));
    }
    this.subIdNameControl.reset();
    this.subIdValueControl.reset();
  }

  removeCustomSubId(index: number) {
    this.customSubIdsFormArray.removeAt(index);
    this.tempSubIds.splice(index, 1);
  }

  prepareTrackingParams(otpSubIds: SubId[] = [], customSubIds: SubId[] = []) {
    const optionsSubIdsValues = otpSubIds;
    optionsSubIdsValues.forEach((subId: SubId) => {
      if (subId.value) {
        subId.value = `{${ subId.name }}`;
      }
    });
  }

  processUpdateFormValue(value: any) {
    this.optionalSubIdsList = value.optionalSubIds.filter((subId: SubId) => subId.value);
    this.data.customSubIdsList = value.customSubIds.map((subId: SubId) => new SubId(subId.label, subId.value, subId.name));
    this.prepareTrackingParams(this.optionalSubIdsList, this.data.customSubIdsList);
  }

  handleSubIdNameControl(value: any) {
    this.isDuplicateWhenAddNew = this.data.customSubIdsList.some((subId: SubId) => subId.name === value)
      || optionalSubIds.some((subId: SubId) => subId.name === value);
    if (this.isDuplicateWhenAddNew) {
      setControlError(this.subIdNameControl, 'duplicate');
    } else {
      removeError(this.subIdNameControl, 'duplicate');
    }
  }

  handleCustomSubIdsFormArray(value) {
    const duplicateItems = value.filter((item: SubId, index: number) => {
      const isDuplicate = value.findIndex((subId: SubId) => subId.name && subId.name === item.name) !== index;
      const isDuplicateWithOptionalSubIds = optionalSubIds.some((subId: SubId) => subId.name === item.name);
      return isDuplicate || isDuplicateWithOptionalSubIds;
    });

    this.isDuplicateWhenEdit = duplicateItems.length > 0;
    if (this.isDuplicateWhenEdit) {
      this.customSubIdsFormArray.controls.forEach((control) => {
        const nameControl = control.get('name');
        const isDuplicate = duplicateItems.some((item: SubId) => item.name && item.name === nameControl.value);
        if (isDuplicate) {
          setControlError(nameControl, 'duplicate');
        }
      });
    } else {
      this.customSubIdsFormArray.controls.forEach((control) => {
        removeError(control.get('name'), 'duplicate');
      });
    }
  }

  isValueChange(i: number) {
    if (i > -1) {
      return this.customSubIdsFormArray.at(i).value.name !== this.tempSubIds[i].name
        || this.customSubIdsFormArray.at(i).value.value !== this.tempSubIds[i].value;
    }
  }

  updateCustomSubId(i: number) {
    this.tempSubIds[i] = this.customSubIdsFormArray.at(i).value;
  }

  resetCustomSubId(i: number) {
    this.customSubIdsFormArray.at(i).patchValue(this.tempSubIds[i]);
  }

  isEditing() {
    return this.customSubIdsFormArray.controls.some((control, index) => this.isValueChange(index))
      || !!this.subIdNameControl.value
      || !!this.subIdValueControl.value;
  }

  onCancel() {
    this.dialogRef.close();
  }

  onToggleSeeMoreCustomSubIds() {
    this.isSeeMoreCustomSubIds = !this.isSeeMoreCustomSubIds;
  }
}

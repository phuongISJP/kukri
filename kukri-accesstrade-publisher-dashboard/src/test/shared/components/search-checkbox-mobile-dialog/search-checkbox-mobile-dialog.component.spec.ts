import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup
} from '@angular/forms';

import {
    ItemGroup,
    SearchCheckboxMobileDialogComponent,
    SearchCheckboxMobileDialogData,
} from '../../../../app';

export class MockMatDialogRef {
  close(): void { }
}

class MockFormBuilder {
  group() {
  }
  array() {
  }
  control() {
  }
}

describe('SearchCheckboxMobileDialogComponent Test', () => {
  let underTest: SearchCheckboxMobileDialogComponent;
  const mockDialogData = {
    selectorName: 'selectorName',
    itemGroups: [ { name: 'name', value: 1, checked: true } ],
    isShowSearchBox: true,
    isShowSelectedItemGroup: true,
  };
  const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();
  const mockFormBuilder = new MockFormBuilder();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: UntypedFormBuilder, useValue: mockFormBuilder },
      ]
    });
  });
  beforeEach(
    inject([ MAT_DIALOG_DATA, MatDialogRef, UntypedFormBuilder ], (
        data: SearchCheckboxMobileDialogData,
        dialogRef: MatDialogRef<SearchCheckboxMobileDialogComponent>,
        formBuilder: UntypedFormBuilder,
      ) => {
        dialogRef.close = jasmine.createSpy('close');
        underTest = new SearchCheckboxMobileDialogComponent(data, dialogRef, formBuilder);
        const formArray = new UntypedFormArray([
          new UntypedFormGroup({
            name: new UntypedFormControl('name'),
            value: new UntypedFormControl(1),
            checked: new UntypedFormControl(false),
          }),
        ]);
        underTest.searchCheckboxForm = new UntypedFormGroup({
          keyword: new UntypedFormControl('keyword'),
          itemGroups: formArray,
        });
      },
    ));

  it('Method onReset SHOULD reset value for searchCheckboxForm WHEN called', () => {
    // when
    underTest.onReset();

    // then
    expect(underTest.searchCheckboxForm.controls['keyword'].value).toBe('');
    expect(underTest.searchCheckboxForm.controls['itemGroups'].value[0].checked).toBeFalsy();
  });

  it('Method onClose SHOULD call dialogRef.close WHEN called', () => {
    // when
    underTest.onClose();

    // then
    expect(mockMatDialogRef.close).toHaveBeenCalled();
  });

  it('Method onRemoveSelectedItemGroup SHOULD uncheck the item WHEN called', () => {
    // given
    const selectedItem: ItemGroup = { name: 'name', value: 1, checked: true, items: [] };

    // when
    underTest.onRemoveSelectedItemGroup(selectedItem);

    // then
    expect(underTest.searchCheckboxForm.controls['itemGroups'].value[0].checked).toBeFalsy();
  });

  it('Method isShowItemGroup SHOULD return true WHEN item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('name', { emitEvent: false });
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowItemGroup SHOULD return true WHEN has sub item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('sub', { emitEvent: false });
    const formArray = new UntypedFormArray([
      new UntypedFormGroup({ name: new UntypedFormControl('sub'), value: new UntypedFormControl(2), checked: new UntypedFormControl(false) }),
    ]);
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
      items: formArray,
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowItemGroup SHOULD return false WHEN both parent and child do not include keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('keyword', { emitEvent: false });
    const formArray = new UntypedFormArray([
      new UntypedFormGroup({ name: new UntypedFormControl('sub'), value: new UntypedFormControl(2), checked: new UntypedFormControl(false) }),
    ]);
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
      items: formArray,
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeFalsy();
  });

  it('Method isShowItemGroup SHOULD return true WHEN item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('name', { emitEvent: false });
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowItemGroup SHOULD return true WHEN has sub item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('sub', { emitEvent: false });
    const formArray = new UntypedFormArray([
      new UntypedFormGroup({ name: new UntypedFormControl('sub'), value: new UntypedFormControl(2), checked: new UntypedFormControl(false) }),
    ]);
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
      items: formArray,
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowItemGroup SHOULD return false WHEN both item and sub item do not include keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('keyword', { emitEvent: false });
    const formArray = new UntypedFormArray([
      new UntypedFormGroup({ name: new UntypedFormControl('sub'), value: new UntypedFormControl(2), checked: new UntypedFormControl(false) }),
    ]);
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
      items: formArray,
    });

    // when
    const actual = underTest.isShowItemGroup(formGroup);

    // then
    expect(actual).toBeFalsy();
  });

  it('Method isShowSubItemGroup SHOULD return true WHEN parent item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('name', { emitEvent: false });
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
    });
    const subFormGroup = new UntypedFormGroup({
      name: new UntypedFormControl('sub'),
      value: new UntypedFormControl(2),
      checked: new UntypedFormControl(false),
    });

    // when
    const actual = underTest.isShowSubItemGroup(formGroup, subFormGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowSubItemGroup SHOULD return true WHEN sub item includes keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('sub', { emitEvent: false });
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
    });
    const subFormGroup = new UntypedFormGroup({
      name: new UntypedFormControl('sub'),
      value: new UntypedFormControl(2),
      checked: new UntypedFormControl(false),
    });

    // when
    const actual = underTest.isShowSubItemGroup(formGroup, subFormGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowSubItemGroup SHOULD return false WHEN both parent and sub item do not include keyword', () => {
    // given
    underTest.searchCheckboxForm.controls['keyword'].patchValue('keyword', { emitEvent: false });
    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl('name'),
      value: new UntypedFormControl(1),
      checked: new UntypedFormControl(false),
    });
    const subFormGroup = new UntypedFormGroup({
      name: new UntypedFormControl('sub'),
      value: new UntypedFormControl(2),
      checked: new UntypedFormControl(false),
    });

    // when
    const actual = underTest.isShowSubItemGroup(formGroup, subFormGroup);

    // then
    expect(actual).toBeFalsy();
  });
});

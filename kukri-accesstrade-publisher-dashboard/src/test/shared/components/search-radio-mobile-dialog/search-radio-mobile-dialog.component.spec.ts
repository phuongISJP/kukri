import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import {
    ItemGroup,
    SearchRadioMobileDialogComponent,
    SearchRadioMobileDialogData,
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

describe('SearchRadioMobileDialogComponent Test', () => {
  let underTest: SearchRadioMobileDialogComponent;
  const mockDialogData = {
    selectorName: 'selectorName',
    itemGroups: [ { name: '1', value: '1', checked: false }, { name: '2', value: '2', checked: false } ],
    selectedItemGroup: { name: '2', value: '2', checked: false },
    isShowSearchBox: true,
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
        data: SearchRadioMobileDialogData,
        dialogRef: MatDialogRef<SearchRadioMobileDialogComponent>,
        formBuilder: UntypedFormBuilder,
      ) => {
        dialogRef.close = jasmine.createSpy('close');
        underTest = new SearchRadioMobileDialogComponent(data, dialogRef, formBuilder);
        underTest.searchRadioForm = new UntypedFormGroup({
          keyword: new UntypedFormControl('keyword'),
          itemGroup: new UntypedFormControl('2'),
        });
      },
    ));

  it('Method onReset SHOULD reset value for searchRadioForm WHEN called', () => {
    // when
    underTest.onReset();

    // then
    expect(underTest.searchRadioForm.controls['keyword'].value).toBe('');
    expect(underTest.searchRadioForm.controls['itemGroup'].value).toEqual('1');
  });

  it('Method onClose SHOULD call dialogRef.close WHEN called', () => {
    // when
    underTest.onClose();

    // then
    expect(mockMatDialogRef.close).toHaveBeenCalled();
  });

  it('Method isShowItemGroup SHOULD return true WHEN item includes keyword', () => {
    // given
    underTest.searchRadioForm.controls['keyword'].patchValue('2', { emitEvent: false });
    const itemGroup = new ItemGroup('2', '2');

    // when
    const actual = underTest.isShowItemGroup(itemGroup);

    // then
    expect(actual).toBeTruthy();
  });

  it('Method isShowItemGroup SHOULD return false WHEN item does not include keyword', () => {
    // given
    underTest.searchRadioForm.controls['keyword'].patchValue('keyword', { emitEvent: false });
    const itemGroup = new ItemGroup('2', '2');

    // when
    const actual = underTest.isShowItemGroup(itemGroup);

    // then
    expect(actual).toBeFalsy();
  });
});

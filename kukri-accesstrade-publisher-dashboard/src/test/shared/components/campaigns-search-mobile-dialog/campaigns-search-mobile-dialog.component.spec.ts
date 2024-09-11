import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material';

import { Observable, of } from 'rxjs';

import {
  CampaignsSearchMobileDialogComponent,
  CampaignsSearchMobileDialogData,
  LocalizationService,
} from '../../../../app';

export class MockMatDialogRef {
  close(): void { }
}

class MockFormBuilder {
  control() {
  }
}

class MockDialog {
  open() {
  }
  close() {
  }
}

class MockLocalizationService {
  localize(): Observable<any> {
    return of( {} );
  }
}

describe('CampaignsSearchMobileDialogComponent Test', () => {
  let underTest: CampaignsSearchMobileDialogComponent;
  const mockDialogData = {
    keyword: 'keyword',
    campaignCategories: [ { name: 'name', value: 1, checked: true } ],
    selectedCampaignCategories: [ { name: 'name', value: 1, checked: true } ],
    campaignTypes: [ { name: 'name', value: 1, checked: true } ],
    selectedCampaignTypes: [ { name: 'name', value: 1, checked: true } ],
    campaignApplications: [ { name: 'name', value: 1, checked: true } ],
    selectedCampaignApplications: [ { name: 'name', value: 1, checked: true } ],
    countries: [ { name: 'name', value: 1, checked: true } ],
    selectedCountries: [ { name: 'name', value: 1, checked: true } ],
  };
  const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();
  const mockDialog = new MockDialog();
  const mockFormBuilder = new MockFormBuilder();
  const mockLocalizationService = new MockLocalizationService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: MatDialog, useValue: mockDialog },
        { provide: FormBuilder, useValue: mockFormBuilder },
        { provide: LocalizationService, useValue: mockLocalizationService },
      ]
    });
  });
  beforeEach(
    inject([ MAT_DIALOG_DATA, MatDialogRef, MatDialog, FormBuilder, LocalizationService ], (
        data: CampaignsSearchMobileDialogData,
        dialogRef: MatDialogRef<CampaignsSearchMobileDialogComponent>,
        dialog: MatDialog,
        formBuilder: FormBuilder,
        localizationService: LocalizationService,
      ) => {
        dialogRef.close = jasmine.createSpy('close');
        underTest = new CampaignsSearchMobileDialogComponent(data, dialogRef, dialog, formBuilder, localizationService);
        const formArray = new FormArray([
          new FormGroup({
            name: new FormControl('name'),
            value: new FormControl(1),
            checked: new FormControl(false),
          }),
        ]);
        underTest.campaignsSearchForm = new FormGroup({
          keyword: new FormControl('keyword'),
          campaignCategories: formArray,
          campaignTypes: formArray,
          campaignApplications: formArray,
          countries: formArray,
        });
      },
    ));

  it('Method onReset SHOULD reset value for campaignsSearchForm WHEN called', () => {
    // when
    underTest.onReset();

    // then
    expect(underTest.campaignsSearchForm.controls['keyword'].value).toBe('');
    expect(underTest.campaignsSearchForm.controls['campaignCategories'].value[0].checked).toBeFalsy();
    expect(underTest.campaignsSearchForm.controls['campaignTypes'].value[0].checked).toBeFalsy();
    expect(underTest.campaignsSearchForm.controls['campaignApplications'].value[0].checked).toBeFalsy();
    expect(underTest.campaignsSearchForm.controls['countries'].value[0].checked).toBeFalsy();
  });

  it('Method onSubmit SHOULD call dialogRef.close WHEN called', () => {
    // when
    underTest.onSubmit();

    // then
    expect(mockMatDialogRef.close).toHaveBeenCalled();
  });

  it('Method onClose SHOULD call dialogRef.close WHEN called', () => {
    // when
    underTest.onClose();

    // then
    expect(mockMatDialogRef.close).toHaveBeenCalled();
  });

  it('Method onClearKeyword SHOULD reset value for keywordFormControl WHEN called', () => {
    // when
    underTest.onClearKeyword();

    // then
    expect(underTest.campaignsSearchForm.controls['keyword'].value).toBe('');
  });
});

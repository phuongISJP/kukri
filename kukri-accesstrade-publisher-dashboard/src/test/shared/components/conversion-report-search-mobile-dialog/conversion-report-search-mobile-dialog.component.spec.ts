import { inject, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup
} from '@angular/forms';

import { Observable, of } from 'rxjs';

import {
    ConversionReportSearchMobileDialogComponent,
    ConversionReportSearchMobileDialogData,
    conversionStatus,
    LocalizationService,
    MomentService,
    periodBase,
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

class MockMomentService {
  getDateDaysBefore(numberOfDaysBefore: number): string {
    return '2024-10-01';
  }
  getDateToday(): string {
    return '2024-10-07';
  }
}

describe('ConversionReportSearchMobileDialogComponent Test', () => {
  let underTest: ConversionReportSearchMobileDialogComponent;
  const mockDialogData = {
    keyword: 'keyword',
    campaigns: [ { name: 'name', value: 1, checked: true } ],
    selectedCampaigns: [ { name: 'name', value: 1, checked: true } ],
    dateTypes: [
      { name: periodBase.conversionDate, value: periodBase.conversionDate, checked: true },
      { name: periodBase.confirmationDate, value: periodBase.confirmationDate, checked: true }
    ],
    selectedDateType: { name: periodBase.confirmationDate, value: periodBase.confirmationDate, checked: true },
    conversionStatuses: [
      { name: conversionStatus.approved, value: conversionStatus.approved, checked: true },
      { name: conversionStatus.rejected, value: conversionStatus.rejected, checked: true },
    ],
    selectedConversionStatus: { name: conversionStatus.rejected, value: conversionStatus.rejected, checked: true },
    fromDate: '2024-09-01',
    toDate: '2024-09-30',
    invoiceNumber: '1',
  };
  const mockMatDialogRef: MockMatDialogRef = new MockMatDialogRef();
  const mockDialog = new MockDialog();
  const mockFormBuilder = new MockFormBuilder();
  const mockLocalizationService = new MockLocalizationService();
  const mockMomentService = new MockMomentService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: MatDialog, useValue: mockDialog },
        { provide: UntypedFormBuilder, useValue: mockFormBuilder },
        { provide: LocalizationService, useValue: mockLocalizationService },
        { provide: MomentService, useValue: mockMomentService },
      ]
    });
  });
  beforeEach(
    inject([ MAT_DIALOG_DATA, MatDialogRef, MatDialog, UntypedFormBuilder, LocalizationService, MomentService ], (
        data: ConversionReportSearchMobileDialogData,
        dialogRef: MatDialogRef<ConversionReportSearchMobileDialogComponent>,
        dialog: MatDialog,
        formBuilder: UntypedFormBuilder,
        localizationService: LocalizationService,
        momentService: MomentService,
      ) => {
        dialogRef.close = jasmine.createSpy('close');
        underTest = new ConversionReportSearchMobileDialogComponent(
          data,
          dialogRef,
          dialog,
          formBuilder,
          localizationService,
          momentService,
          {} as any,
        );
        const formArray = new UntypedFormArray([
          new UntypedFormGroup({
            name: new UntypedFormControl('name'),
            value: new UntypedFormControl(1),
            checked: new UntypedFormControl(false),
          }),
        ]);
        underTest.conversionReportSearchForm = new UntypedFormGroup({
          campaigns: formArray,
          dateType: new UntypedFormControl(periodBase.confirmationDate),
          fromDate: new UntypedFormControl('2024-09-01'),
          toDate: new UntypedFormControl('2024-09-30'),
          conversionStatus: new UntypedFormControl(conversionStatus.rejected),
          invoiceNumber: new UntypedFormControl('1'),
        });
      },
    ));

  it('Method onReset SHOULD reset value for conversionReportSearchForm WHEN called', () => {
    // when
    underTest.onReset();

    // then
    expect(underTest.conversionReportSearchForm.controls['campaigns'].value[0].checked).toBeFalsy();
    expect(underTest.conversionReportSearchForm.controls['dateType'].value).toEqual(periodBase.conversionDate);
    expect(underTest.conversionReportSearchForm.controls['fromDate'].value).toEqual('2024-10-01');
    expect(underTest.conversionReportSearchForm.controls['toDate'].value).toEqual('2024-10-07');
    expect(underTest.conversionReportSearchForm.controls['conversionStatus'].value).toEqual(conversionStatus.all);
    expect(underTest.conversionReportSearchForm.controls['invoiceNumber'].value).toEqual('');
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
});

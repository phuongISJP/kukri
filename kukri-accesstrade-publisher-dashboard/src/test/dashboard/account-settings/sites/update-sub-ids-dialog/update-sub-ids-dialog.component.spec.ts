import { inject, TestBed } from '@angular/core/testing';
import {
  ReactiveFormsModule,
  UntypedFormArray,
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { BehaviorSubject, Observable, of } from 'rxjs';

import { DeviceService, SiteService, SubId } from '../../../../../app';
import {
  UpdateSubIdsDialogComponent,
  UpdateSubIdsDialogData
} from '../../../../../app/dashboard/account-settings';

class MockSiteService {
  updateSubIds(): Observable<any> {
    return of(null);
  }

  listSubIds(): Observable<any> {
    return of(null);
  }

  generateTrackingUrl(subIds: SubId[], siteUrl: string) {
    return '';
  }
}

class MockFormBuilder {
  group() {
    return {
      valueChanges: of({}),
      patchValue: () => {
      },
    };
  }

  control() {
    return {
      valueChanges: of({}),
      patchValue: () => {
      },
    };
  }

  get() {
    return {
      valueChanges: of({}),
      patchValue: () => {
      },
    };
  }

  array() {
    return {
      valueChanges: of({}),
      patchValue: () => {
      },
    };
  }

  valid() {
    return true;
  }

  valueChanges() {
    return of({});
  }
}

class MockDeviceService {
  isMobile: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isMobile$: Observable<boolean> = this.isMobile.asObservable();
}

describe('UpdateSubIdsDialogComponent Test', () => {
  let underTest: UpdateSubIdsDialogComponent;
  const mockFormBuilder = new MockFormBuilder();
  const mockSiteService = new MockSiteService();
  const mockDeviceService = new MockDeviceService();
  const subIds: SubId[] = [
    { label: 'subId1', value: 'value1', name: 'name1' },
    { label: 'subId2', value: 'value2', name: 'name2' },
    { label: 'subId3', value: 'value3', name: 'name3' }
  ];
  const mockData = {
    siteId: 1,
    subIdGroup: {
      baseTrackingUrl: '',
      subIds,
    },
    customSubIdsList: [],
  };
  const formGroup = new UntypedFormGroup({
    optionalSubIds: new UntypedFormGroup({
      subId1: new UntypedFormGroup({
        label: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
        name: new UntypedFormControl('name1'),
      }),
      subId2: new UntypedFormGroup({
        label: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
        name: new UntypedFormControl('name2'),
      }),
    }),
    customSubIds: new UntypedFormGroup({
      customSubId1: new UntypedFormGroup({
        label: new UntypedFormControl('customSubId1'),
        value: new UntypedFormControl('value1'),
        name: new UntypedFormControl('customSubId1'),
      }),
      customSubId2: new UntypedFormGroup({
        label: new UntypedFormControl('customSubId2'),
        value: new UntypedFormControl('value2'),
        name: new UntypedFormControl('customSubId2'),
      }),
      customSubId3: new UntypedFormGroup({
        label: new UntypedFormControl('customSubId3'),
        value: new UntypedFormControl('value3'),
        name: new UntypedFormControl('customSubId3'),
      }),
    })
  });
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<UpdateSubIdsDialogComponent>>;

  beforeEach(() => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', [ 'close' ]);

    TestBed.configureTestingModule({
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: SiteService, useValue: mockSiteService },
        { provide: UntypedFormBuilder, useValue: mockFormBuilder },
        { provide: DeviceService, useValue: mockDeviceService },
      ],
      imports: [ ReactiveFormsModule ],
    });
  });

  beforeEach(
    inject(
      [ MAT_DIALOG_DATA, MatDialogRef, SiteService, UntypedFormBuilder, DeviceService ],
      (
          data: UpdateSubIdsDialogData,
          dialogRef: MatDialogRef<UpdateSubIdsDialogComponent>,
          siteService: SiteService,
          fb: UntypedFormBuilder,
          deviceService: DeviceService,
        ) => {
          underTest = new UpdateSubIdsDialogComponent(data, dialogRef, siteService, fb, deviceService);
      }
    ),
  );

  it('Getter trackingUrl SHOULD call siteService with correct param', () => {
    // given
    const otpSubIds: SubId[] = [
      { label: 'OTP 1', value: 'otp-value-1', name: 'otp-1' },
      { label: 'OTP 2', value: 'otp-value-2', name: 'otp-2' }
    ];
    const customSubIds: SubId[] = [
      { label: 'Custom 1', value: 'custom-value-1', name: 'custom-1' },
      { label: 'Custom 2', value: 'custom-value-2', name: 'custom-2' }
    ];
    const baseTrackingUrl = 'www.site.test';
    const expectedResult = 'www.site.test?otp-1={otp-1}&otp-2={otp-2}&custom-1=custom-value-1&custom-2=custom-value-2';
    underTest.data.subIdGroup.baseTrackingUrl = baseTrackingUrl;
    underTest.data.customSubIdsList = customSubIds;
    underTest.optionalSubIdsList = otpSubIds;
    spyOn(mockSiteService, 'generateTrackingUrl').and.returnValue(expectedResult);

    // when
    const actual = underTest.trackingUrl;

    // then
    expect(underTest.trackingUrl).toBe(expectedResult);
    expect(mockSiteService.generateTrackingUrl).toHaveBeenCalledWith(
      [ ...otpSubIds, ...customSubIds ],
      baseTrackingUrl
    );
  });

  it('Method isValueChange SHOULD return true if the value at index i is different from tempSubIds', () => {
    // given
    const i = 1;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId3', value: 'value3' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    underTest.tempSubIds = tempSubIds;

    // when
    const result = underTest.isValueChange(i);

    // then
    expect(result).toBeTruthy();
  });

  it('Method isValueChange SHOULD return false if the value at index i is the same as tempSubIds', () => {
    // given
    const i = 1;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId3'),
        value: new UntypedFormControl('value3'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId3', value: 'value3' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    underTest.tempSubIds = tempSubIds;

    // when
    const result = underTest.isValueChange(i);

    // then
    expect(result).toBeFalsy();
  });

  it('Method updateCustomSubId SHOULD update tempSubIds correctly with the value at index i of customSubIdsFormArray', () => {
    // given
    const i = 1;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId3', value: 'value3' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    underTest.tempSubIds = tempSubIds;

    // when
    underTest.updateCustomSubId(i);

    // then
    expect(underTest.tempSubIds[i].name).toBe('subId2');
    expect(underTest.tempSubIds[i].value).toBe('value2');
  });

  it('Method resetCustomSubId SHOULD update customSubIdsFormArray correctly with the value at index i of tempSubIds', () => {
    // given
    const i = 0;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId3', value: 'value3' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    underTest.tempSubIds = tempSubIds;

    // when
    underTest.resetCustomSubId(i);

    // then
    expect(underTest.customSubIdsFormArray.at(i).value.name).toBe('subId1');
    expect(underTest.customSubIdsFormArray.at(i).value.value).toBe('value1');
  });

  it('Method isEditing SHOULD return true when customSubIdsFormArray has isValueChange item', () => {
    // given
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    spyOn(underTest, 'isValueChange').and.returnValue(true);

    // when
    const result = underTest.isEditing();

    // then
    expect(result).toBeTruthy();
  });

  it('Method isEditing SHOULD return true when subIdNameControl has value', () => {
    // given
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
      subIdName: new UntypedFormControl('subIdName'),
    });
    spyOn(underTest, 'isValueChange').and.returnValue(false);

    // when
    const result = underTest.isEditing();

    // then
    expect(result).toBeTruthy();
  });

  it('Method isEditing SHOULD return true when subIdValueControl has value', () => {
    // given
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
      subIdName: new UntypedFormControl(''),
      subIdValue: new UntypedFormControl('subIdValue'),
    });
    spyOn(underTest, 'isValueChange').and.returnValue(false);

    // when
    const result = underTest.isEditing();

    // then
    expect(result).toBeTruthy();
  });

  it('Method handleCustomSubIdsFormArray SHOULD set isDuplicateWhenEdit to true and set control error for duplicate items', () => {
    // given
    const value = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId2', value: 'value2' },
      { name: 'subId1', value: 'value3' },
    ];
    const optionalSubIds = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('optionalSubId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('optionalSubId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    const customSubIds = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds,
      optionalSubIds,
    });

    // when
    underTest.handleCustomSubIdsFormArray(value);

    // then
    expect(underTest.isDuplicateWhenEdit).toBe(true);
    const control1 = underTest.customSubIdsFormArray.controls[0].get('name');
    const control2 = underTest.customSubIdsFormArray.controls[1].get('name');
    expect(control1.errors).toEqual({ duplicate: true });
    expect(control2.errors).toBeNull();
  });

  it('Method handleCustomSubIdsFormArray SHOULD set isDuplicateWhenEdit to false and remove control error for non-duplicate items', () => {
    // given
    const value = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId2', value: 'value2' },
      { name: 'subId3', value: 'value3' },
    ];
    const optionalSubIds = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('optionalSubId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('optionalSubId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
    ]);
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
      optionalSubIds,
    });

    // when
    underTest.handleCustomSubIdsFormArray(value);

    // then
    expect(underTest.isDuplicateWhenEdit).toBe(false);
    const control1 = underTest.customSubIdsFormArray.controls[0].get('name');
    const control2 = underTest.customSubIdsFormArray.controls[1].get('name');
    expect(control1.errors).toBeNull();
    expect(control2.errors).toBeNull();
  });

  it('Method processUpdateFormValue SHOULD update optionalSubIdsList, customSubIdsList, and call prepareTrackingParams correctly', () => {
    // given
    const value = {
      optionalSubIds: [
        { label: 'optionalSubId1', value: true, name: 'optionalSubId1' },
        { label: 'optionalSubId2', value: false, name: 'optionalSubId2' },
      ],
      customSubIds: [
        { label: 'customSubId1', value: 'value1', name: 'subId1' },
        { label: 'customSubId2', value: 'value2', name: 'subId2' },
      ],
    };
    underTest.optionalSubIdsList = [];
    underTest.data.customSubIdsList = [];
    spyOn(underTest, 'prepareTrackingParams').and.stub();

    // when
    underTest.processUpdateFormValue(value);

    // then
    expect(underTest.optionalSubIdsList.length).toBe(1);
    expect(underTest.optionalSubIdsList[0].label).toBe('optionalSubId1');
    expect(underTest.optionalSubIdsList[0].value).toBeTruthy();
    expect(underTest.optionalSubIdsList[0].name).toBe('optionalSubId1');

    expect(underTest.data.customSubIdsList.length).toBe(2);
    expect(underTest.data.customSubIdsList[0].label).toBe('customSubId1');
    expect(underTest.data.customSubIdsList[0].value).toBe('value1');
    expect(underTest.data.customSubIdsList[0].name).toBe('subId1');
    expect(underTest.data.customSubIdsList[1].label).toBe('customSubId2');
    expect(underTest.data.customSubIdsList[1].value).toBe('value2');
    expect(underTest.data.customSubIdsList[1].name).toBe('subId2');

    expect(underTest.prepareTrackingParams).toHaveBeenCalled();
  });

  it('Method removeCustomSubId SHOULD remove item at the specified index from customSubIdsFormArray and tempSubIds', () => {
    // given
    const index = 1;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId1'),
        value: new UntypedFormControl('value1'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId2'),
        value: new UntypedFormControl('value2'),
      }),
      new UntypedFormGroup({
        name: new UntypedFormControl('subId3'),
        value: new UntypedFormControl('value3'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId1', value: 'value1' },
      { name: 'subId2', value: 'value2' },
      { name: 'subId3', value: 'value3' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
    });
    underTest.tempSubIds = tempSubIds;

    // when
    underTest.removeCustomSubId(index);

    // then
    expect(underTest.customSubIdsFormArray.length).toBe(2);
    expect(underTest.tempSubIds.length).toBe(2);
    expect(underTest.customSubIdsFormArray.controls[0].get('name').value).toBe('subId1');
    expect(underTest.customSubIdsFormArray.controls[1].get('name').value).toBe('subId3');
    expect(underTest.tempSubIds[0].name).toBe('subId1');
    expect(underTest.tempSubIds[1].name).toBe('subId3');
  });

  it('Method addCustomSubId SHOULD not add a new item to customSubIdsFormArray and tempSubIds if subIdNameControl and subIdValueControl are empty', () => {
    // given
    underTest.isDuplicateWhenAddNew = false;
    const customSubIdsFormArray = new UntypedFormArray([]);
    const tempSubIds = [];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
      subIdName: new UntypedFormControl(),
      subIdValue: new UntypedFormControl(),
    });
    underTest.tempSubIds = tempSubIds;

    // when
    underTest.addCustomSubId();

    // then
    expect(underTest.customSubIdsFormArray.length).toBe(0);
    expect(underTest.tempSubIds.length).toBe(0);
  });

  it('Method addCustomSubId SHOULD not add a new item to customSubIdsFormArray and tempSubIds if isDuplicateWhenAddNew is true', () => {
    // given
    underTest.isDuplicateWhenAddNew = true;
    const customSubIdsFormArray = new UntypedFormArray([
      new UntypedFormGroup({
        name: new UntypedFormControl('subId4'),
        value: new UntypedFormControl('value1'),
      }),
    ]);
    const tempSubIds = [
      { name: 'subId4', value: 'value1' },
    ];
    underTest.editTrackingUrlForm = new UntypedFormGroup({
      customSubIds: customSubIdsFormArray,
      subIdName: new UntypedFormControl('subId4'),
      subIdValue: new UntypedFormControl('value4'),
    });
    underTest.tempSubIds = tempSubIds;

    // when
    underTest.addCustomSubId();

    // then
    expect(underTest.customSubIdsFormArray.length).toBe(1);
    expect(underTest.tempSubIds.length).toBe(1);
  });
});

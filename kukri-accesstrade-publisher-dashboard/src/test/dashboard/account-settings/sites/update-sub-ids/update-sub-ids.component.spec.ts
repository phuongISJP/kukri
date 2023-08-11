import {inject, TestBed} from '@angular/core/testing';
import {ActivatedRoute, Router} from '@angular/router';
import {SiteService, SubId, SubIdGroup} from '../../../../../app';
import {Observable, of} from 'rxjs';
import {TranslateService} from "@ngx-translate/core";
import {FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {
    UpdateSubIdsComponent
} from '../../../../../app/dashboard/account-settings/sites/update-sub-ids/update-sub-ids.component';

class MockActivatedRoute {
    params = of({});
}

class MockSiteService {
    updateSubIds(): Observable<any> {
        return of(null);
    }

    listSubIds(): Observable<any> {
        return of(null);
    };

    generateTrackingUrl(subIds: SubId[], siteUrl: string) {
        return '';
    }
}

class MockTranslateService {
    get() {
    };
}

class MockRouter {
    navigate() {
    };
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


describe('UpdateSubIdComponent Test', () => {
    let underTest: UpdateSubIdsComponent;
    const mockFormBuilder = new MockFormBuilder();
    let mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const subIds: SubId[] = [
        {label: 'subId1', value: 'value1', name: 'name1'},
        {label: 'subId2', value: 'value2', name: 'name2'},
        {label: 'subId3', value: 'value3', name: 'name3'}
    ];
    const formGroup = new FormGroup({
        optionalSubIds: new FormGroup({
            subId1: new FormGroup({
                label: new FormControl('subId1'),
                value: new FormControl('value1'),
                name: new FormControl('name1'),
            }),
            subId2: new FormGroup({
                label: new FormControl('subId2'),
                value: new FormControl('value2'),
                name: new FormControl('name2'),
            }),
        }),
        customSubIds: new FormGroup({
            customSubId1: new FormGroup({
                label: new FormControl('customSubId1'),
                value: new FormControl('value1'),
                name: new FormControl('customSubId1'),
            }),
            customSubId2: new FormGroup({
                label: new FormControl('customSubId2'),
                value: new FormControl('value2'),
                name: new FormControl('customSubId2'),
            }),
            customSubId3: new FormGroup({
                label: new FormControl('customSubId3'),
                value: new FormControl('value3'),
                name: new FormControl('customSubId3'),
            }),
        })
    });
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: SiteService, useValue: mockSiteService},
                {provide: TranslateService, useValue: mockTranslateService},
                {provide: Router, useValue: mockRouter},
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
                {provide: FormBuilder, useValue: mockFormBuilder},
            ],
            imports: [FormsModule, ReactiveFormsModule],
        });
        mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    });

    beforeEach(inject([SiteService, TranslateService, Router, ActivatedRoute, FormBuilder],
        (siteService: SiteService, translate: TranslateService, router: Router, route: ActivatedRoute, fb: FormBuilder) => {
            underTest = new UpdateSubIdsComponent(siteService, translate, router, route, fb);
        }));

    it('Method prepareTrackingParams SHOULD generate correct tracking URL with empty SubIds', () => {
        // given
        const subIdGroup = { baseTrackingUrl: 'https://example.com/track' };
        underTest.subIdGroup.baseTrackingUrl = subIdGroup.baseTrackingUrl;
        underTest.trackingUrl = '';
        const expectedResult = 'https://example.com/track';
        spyOn(mockSiteService, 'generateTrackingUrl').and.returnValue(expectedResult);

        // when
        underTest.prepareTrackingParams();

        // then
        expect(underTest.trackingUrl).toBe(expectedResult);
        expect(mockSiteService.generateTrackingUrl).toHaveBeenCalledWith(
            [],
            subIdGroup.baseTrackingUrl
        );
    });

    it('Method prepareTrackingParams SHOULD generate correct tracking URL with OTP and custom SubIds', () => {
        // given
        const otpSubIds: SubId[] = [
            {label: 'OTP 1', value: 'otp-value-1', name: 'otp-1'},
            {label: 'OTP 2', value: 'otp-value-2', name: 'otp-2'}
        ];
        const customSubIds: SubId[] = [
            {label: 'Custom 1', value: 'custom-value-1', name: 'custom-1'},
            {label: 'Custom 2', value: 'custom-value-2', name: 'custom-2'}
        ];
        const baseTrackingUrl = 'www.site.test' ;
        const expectedResult = 'www.site.test?otp-1={otp-1}&otp-2={otp-2}&custom-1=custom-value-1&custom-2=custom-value-2';
        underTest.trackingUrl = '';
        underTest.subIdGroup.baseTrackingUrl = baseTrackingUrl;
        spyOn(mockSiteService, 'generateTrackingUrl').and.returnValue(expectedResult);

        // when
        underTest.prepareTrackingParams(otpSubIds, customSubIds);

        // then
        expect(underTest.trackingUrl).toBe(expectedResult);
        expect(mockSiteService.generateTrackingUrl).toHaveBeenCalledWith(
            [...otpSubIds, ...customSubIds],
            baseTrackingUrl
        );
    });

    it('Method handleSubIds SHOULD handle subIds and update form controls correctly', () => {
        // given
        const params = {
            siteId: '1',
        };

        const subIdGroup: SubIdGroup = {
            baseTrackingUrl: 'baseTrackingUrl',
            subIds
        };
        const customSubIdsFormArray = new FormArray([]);
        const optionalSubIdsFormArray = new FormArray([]);
        spyOn(mockFormBuilder, 'group').and.returnValue(formGroup);
        spyOn(mockSiteService, 'listSubIds').and.returnValue(of(subIdGroup));
        underTest.editTrackingUrlForm = new FormGroup({
            optionalSubIds: customSubIdsFormArray,
            customSubIds: optionalSubIdsFormArray,
        });

        // when
        underTest.handleSubIds(params);

        // then
        expect(mockSiteService.listSubIds).toHaveBeenCalled();
        expect(mockFormBuilder.group).toHaveBeenCalled();
        expect(underTest.siteId).toBe(1);
        expect(underTest.subIdGroup).toBe(subIdGroup);
        expect(underTest.subIdGroup.baseTrackingUrl).toBe('baseTrackingUrl');
        expect(underTest.isLoading).toBe(false);
        expect(underTest.isFailed).toBe(false);
    });

    it('Method isValueChange SHOULD return true if the value at index i is different from tempSubIds', () => {
        // given
        const i = 1;
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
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
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId3'),
                value: new FormControl('value3'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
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
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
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
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
            customSubIds: customSubIdsFormArray,
        });
        underTest.tempSubIds = tempSubIds;

        // when
        underTest.resetCustomSubId(i);

        // then
        expect(underTest.customSubIdsFormArray.at(i).value.name).toBe('subId1');
        expect(underTest.customSubIdsFormArray.at(i).value.value).toBe('value1');
    });

    it('Method isEditing SHOULD return true when tempSubIds is different from customSubIdsList', () => {
        // given
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId3', value: 'value3' },
        ];
        const customSubIdsList = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId2', value: 'value2' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.tempSubIds = tempSubIds;
        underTest.customSubIdsList = customSubIdsList;

        // when
        const result = underTest.isEditing();

        // then
        expect(result).toBeTruthy();
    });

    it('Method isEditing SHOULD return false when tempSubIds is the same as customSubIdsList', () => {
        // given
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId2', value: 'value2' },
        ];
        const customSubIdsList = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId2', value: 'value2' },
        ];
        underTest.tempSubIds = tempSubIds;
        underTest.customSubIdsList = customSubIdsList;

        // when
        const result = underTest.isEditing();

        // then
        expect(result).toBeFalsy();
    });

    it('Method handleCustomSubIdsFormArray SHOULD set isDuplicateWhenEdit to true and set control error for duplicate items', () => {
        // given
        const value = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId2', value: 'value2' },
            { name: 'subId1', value: 'value3' },
        ];
        const optionalSubIds = new FormArray( [
            new FormGroup({
                name: new FormControl('optionalSubId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('optionalSubId2'),
                value: new FormControl('value2'),
            }),
        ]);
        const customSubIds = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
        ]);
        underTest.editTrackingUrlForm = new FormGroup({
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
        const optionalSubIds = new FormArray( [
            new FormGroup({
                name: new FormControl('optionalSubId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('optionalSubId2'),
                value: new FormControl('value2'),
            }),
        ]);
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
        ]);
        underTest.editTrackingUrlForm = new FormGroup({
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
        underTest.customSubIdsList = [];
        spyOn(underTest, 'prepareTrackingParams').and.stub();

        // when
        underTest.processUpdateFormValue(value);

        // then
        expect(underTest.optionalSubIdsList.length).toBe(1);
        expect(underTest.optionalSubIdsList[0].label).toBe('optionalSubId1');
        expect(underTest.optionalSubIdsList[0].value).toBeTruthy();
        expect(underTest.optionalSubIdsList[0].name).toBe('optionalSubId1');

        expect(underTest.customSubIdsList.length).toBe(2);
        expect(underTest.customSubIdsList[0].label).toBe('customSubId1');
        expect(underTest.customSubIdsList[0].value).toBe('value1');
        expect(underTest.customSubIdsList[0].name).toBe('subId1');
        expect(underTest.customSubIdsList[1].label).toBe('customSubId2');
        expect(underTest.customSubIdsList[1].value).toBe('value2');
        expect(underTest.customSubIdsList[1].name).toBe('subId2');

        expect(underTest.prepareTrackingParams).toHaveBeenCalled();
    });

    it('Method removeCustomSubId SHOULD remove item at the specified index from customSubIdsFormArray and tempSubIds', () => {
        // given
        const index = 1;
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId1'),
                value: new FormControl('value1'),
            }),
            new FormGroup({
                name: new FormControl('subId2'),
                value: new FormControl('value2'),
            }),
            new FormGroup({
                name: new FormControl('subId3'),
                value: new FormControl('value3'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId1', value: 'value1' },
            { name: 'subId2', value: 'value2' },
            { name: 'subId3', value: 'value3' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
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
        const customSubIdsFormArray = new FormArray([]);
        const tempSubIds = [];
        underTest.editTrackingUrlForm = new FormGroup({
            customSubIds: customSubIdsFormArray,
            subIdName: new FormControl(),
            subIdValue: new FormControl(),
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
        const customSubIdsFormArray = new FormArray([
            new FormGroup({
                name: new FormControl('subId4'),
                value: new FormControl('value1'),
            }),
        ]);
        const tempSubIds = [
            { name: 'subId4', value: 'value1' },
        ];
        underTest.editTrackingUrlForm = new FormGroup({
            customSubIds: customSubIdsFormArray,
            subIdName: new FormControl('subId4'),
            subIdValue: new FormControl('value4'),
        });
        underTest.tempSubIds = tempSubIds;

        // when
        underTest.addCustomSubId();

        // then
        expect(underTest.customSubIdsFormArray.length).toBe(1);
        expect(underTest.tempSubIds.length).toBe(1);
    });
});

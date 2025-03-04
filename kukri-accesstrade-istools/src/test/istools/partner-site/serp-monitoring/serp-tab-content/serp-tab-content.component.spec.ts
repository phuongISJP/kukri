import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import {
    UntypedFormArray,
    UntypedFormBuilder,
    UntypedFormControl,
    UntypedFormGroup,
    Validators
} from '@angular/forms';

import { Observable, of, throwError } from 'rxjs';

import {
    AlertsService,
    KeywordList,
    KeywordListPayload,
    PopupConfiguration,
    SAVE_SETTING_FAILED_MSG,
    SAVE_SETTING_SUCCESS_MSG,
    SerpMonitoringService
} from '../../../../../app';
import { SerpTabContentComponent } from '../../../../../app/istools/partner-site';

class MockSerpMonitoringService {
    getKeywordList(countryCode: string): Observable<any> {
        return of([]);
    }

    createKeywordList(payload: any): Observable<any> {
        return of(null);
    }

    updateKeywordList( keywordList: any, payload: any): Observable<any> {
        return of(null);
    }

    getSetting( countryCode: string): Observable<any> {
        return of({});
    }

    getCities(countryCode: string): Observable<any> {
        return of([]);
    }

    saveSetting( payload: any): Observable<any> {
        return of(null);
    }

    deleteKeywordList( payload: any): Observable<any> {
        return of(null);
    }
}

class MockAlertsService {
    showSuccess(message: string) {}

    showError(error: any) {}
}

describe('SerpTabContentComponent Test', () => {
    let underTest: SerpTabContentComponent;
    const mockSerpMonitoringService = new MockSerpMonitoringService();
    const mockFormBuilder = new UntypedFormBuilder();
    const mockAlertsService = new MockAlertsService();
    const keywordList: KeywordList[] = [
        {id: 1, category: 'keyword1', keywords: ['keyword1', 'keyword2', 'keyword3']},
        {id: 2, category: 'keyword2', keywords: ['keyword4', 'keyword5', 'keyword6']}
    ];
    const cities = [
        'Kuala Lumpur',
        'Johor Bahru',
        'Kota Kinabalu',
        'Kuching',
    ];
    const setting = {
        countryCode: 'ID',
        city: 'Majene',
        frequency: 'EVERY_MONTH',
        status: 'ENABLE'
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: SerpMonitoringService, useValue: mockSerpMonitoringService},
                {provide: UntypedFormBuilder, useValue: mockFormBuilder},
                {provide: AlertsService, useValue: mockAlertsService}
            ]
        });
    });
    beforeEach(
        inject([SerpMonitoringService, UntypedFormBuilder, AlertsService],
            (
                serpMonitoringService: SerpMonitoringService,
                formBuilder: UntypedFormBuilder,
                alertsService: AlertsService
            ) => {
                underTest = new SerpTabContentComponent(serpMonitoringService, formBuilder, alertsService);
            })
    );

    it('Method ngOnInit SHOULD initialize form WHEN component initialize', () => {
        // given
        spyOn(underTest, 'initForm').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initForm).toHaveBeenCalled();
    });

    it('Method keywordListControl SHOULD return the FormArray control for keywordList', () => {
        // given
        initKeywordForm();

        // when
        const keywordListControl = underTest.keywordListControl;

        // then
        expect(keywordListControl).toBeTruthy();
        expect(keywordListControl instanceof UntypedFormArray).toBe(true);
    });

    it('Method newListNameControl SHOULD return the control for newListName', () => {
        // given
        initKeywordForm();

        // when
        const newListNameControl = underTest.newListNameControl;

        // then
        expect(newListNameControl).toBeTruthy();
        expect(newListNameControl instanceof UntypedFormControl).toBe(true);
    });

    it('Method newListKeywordsControl SHOULD return the control for newListKeywords', () => {
        // given
        initKeywordForm();

        // when
        const newListKeywordsControl = underTest.newListKeywordsControl;

        // then
        expect(newListKeywordsControl).toBeTruthy();
        expect(newListKeywordsControl instanceof UntypedFormControl).toBe(true);
    });

    it('Mehod ngOnChanges SHOULD call getSerpMonitoringData WHEN called and given country code valid', () => {
        // given
        const changes = {
            countryCode: {
                previousValue: 'MY',
                currentValue: 'ID',
                firstChange: false,
                isFirstChange: () => false
            }
        };
        spyOn(underTest, 'getSerpMonitoringData').and.stub();

        // when
        underTest.ngOnChanges(changes);

        // then
        expect(underTest.getSerpMonitoringData).toHaveBeenCalled();
    });

    it('Method ngOnChanges SHOULD not call getSerpMonitoringData WHEN called and and country code undefined', () => {
        // given
        const changes = {
            countryCode: {
                previousValue: 'MY',
                currentValue: undefined,
                firstChange: false,
                isFirstChange: () => false
            }
        };

        spyOn(underTest, 'getSerpMonitoringData').and.stub();

        // when
        underTest.ngOnChanges(changes);

        // then
        expect(underTest.getSerpMonitoringData).not.toHaveBeenCalled();
    });

    it('Method initForm SHOULD initialize correct forms WHEN called', () => {
        // given
        underTest.keywordForm = new UntypedFormGroup({});
        underTest.settingForm = new UntypedFormGroup({});

        // when
        underTest.initForm();

        // then
        expect(underTest.keywordForm).toBeDefined();
        expect(underTest.keywordForm.get('newListName')).toBeDefined();
        expect(underTest.keywordForm.get('newListKeywords')).toBeDefined();
        expect(underTest.keywordForm.get('keywordList')).toBeDefined();
        expect(underTest.settingForm).toBeDefined();
        expect(underTest.settingForm.get('settingId')).toBeDefined();
        expect(underTest.settingForm.get('isMonitoringEnabled')).toBeDefined();
        expect(underTest.settingForm.get('city')).toBeDefined();
    });

    it('Method createKeywordListForm SHOULD return a FormGroup with correct values', () => {
        // given
        initKeywordForm();
        const mockData: KeywordList = {
            id: 1,
            category: 'sport',
            keywords: ['football', 'golf', 'gym']
        };

        // when
        const formGroup = underTest.createKeywordListForm(mockData);

        // then
        expect(formGroup).toBeTruthy();
        expect(formGroup.get('id').value).toBe(mockData.id);
        expect(formGroup.get('category').value).toBe(mockData.category);
        expect(formGroup.get('keywords').value).toEqual(mockData.keywords);
        expect(formGroup.get('category').valid).toBe(true);
        expect(formGroup.get('keywords').valid).toBe(true);
    });

    it('Method saveNewKeywordList SHOULD save new keyword list WHEN called successfully', () => {
        // given
        initKeywordForm();
        underTest.newListNameControl.setValue('category1');
        underTest.countryCode = 'ID';
        const mockEvent = ['keyword7', 'keyword8', 'keyword9'];
        const payload: KeywordListPayload = {
            countryCode: underTest.countryCode,
            category: underTest.newListNameControl.value,
            keywords: mockEvent
        };
        spyOn(mockSerpMonitoringService, 'createKeywordList').withArgs(payload).and.returnValue(of(null));
        spyOn(underTest, 'reloadKeywordList').and.stub();

        // when
        underTest.saveNewKeywordList(mockEvent);

        // then
        expect(mockSerpMonitoringService.createKeywordList).toHaveBeenCalledWith(payload);
        expect(underTest.reloadKeywordList).toHaveBeenCalled();
        expect(underTest.isFailed).toBeFalsy();
        expect(underTest.isAddnew).toBeFalsy();
    });

    it('Method saveNewKeywordList SHOULD not save new keyword list WHEN called and error occurred', () => {
        // given
        initKeywordForm();
        underTest.newListNameControl.setValue('category1');
        underTest.countryCode = 'ID';
        const mockEvent = ['keyword7', 'keyword8', 'keyword9'];
        const payload: KeywordListPayload = {
            countryCode: underTest.countryCode,
            category: underTest.newListNameControl.value,
            keywords: mockEvent
        };
        const mockError = {error: {errorMessage: 'error'}};
        spyOn(mockSerpMonitoringService, 'createKeywordList').and.returnValue(throwError(mockError));
        spyOn(mockAlertsService, 'showError').and.stub();
        spyOn(underTest, 'reloadKeywordList').and.stub();

        // when
        underTest.saveNewKeywordList(mockEvent);

        // then
        expect(mockSerpMonitoringService.createKeywordList).toHaveBeenCalledWith(payload);
        expect(underTest.reloadKeywordList).not.toHaveBeenCalled();
        expect(mockAlertsService.showError).toHaveBeenCalledWith(mockError.error.errorMessage);
    });

    it('Method getSerpMonitoringData SHOULD call service and set correct values WHEN called', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.keywordList = [];
        underTest.cities = [];
        initKeywordForm();
        initSettingForm();
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of(keywordList));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));
        spyOn(mockSerpMonitoringService, 'getSetting').and.returnValue(of(setting));
        spyOn(underTest, 'createKeywordListForm').and.callThrough();

        // when
        underTest.getSerpMonitoringData();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getSetting).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.createKeywordListForm).toHaveBeenCalledTimes(keywordList.length);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.keywordList).toEqual(keywordList);
        expect(underTest.keywordForm.get('keywordList').value).toEqual(keywordList);
        expect(underTest.settingForm.get('city').value).toBe(setting.city);
        expect(underTest.settingForm.get('isMonitoringEnabled').value).toBeTruthy();
        expect(underTest.settingForm.get('frequency').value).toBe('EVERY_MONTH');
        expect(underTest.cities).toEqual(cities);
    });

    it('Method getSerpMonitoringData SHOULD set correct values WHEN service return empty keywordList', () => {
        // given
        initSettingForm();
        initKeywordForm();
        underTest.countryCode = 'MY';
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of([]));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));
        spyOn(mockSerpMonitoringService, 'getSetting').and.returnValue(of(setting));

        // when
        underTest.getSerpMonitoringData();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getSetting).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isNodata).toBeTruthy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.keywordList).toEqual([]);
        expect(underTest.cities).toEqual(cities);
        expect(underTest.settingForm.get('city').value).toBe(setting.city);
        expect(underTest.settingForm.get('isMonitoringEnabled').value).toBe(setting.status === 'ENABLE');
        expect(underTest.settingForm.get('frequency').value).toBe(setting.frequency);
    });

    it('Method getSerpMonitoringData SHOULD set correct values WHEN service return error', () => {
        // given
        underTest.countryCode = 'MY';
        const mockError = {error: {errorMessage: 'error'}};
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(throwError(mockError));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));
        spyOn(mockSerpMonitoringService, 'getSetting').and.returnValue(of(setting));
        spyOn(mockAlertsService, 'showError').and.stub();

        // when
        underTest.getSerpMonitoringData();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getSetting).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isLoading).toBeFalsy();
        expect(mockAlertsService.showError).toHaveBeenCalledWith(mockError.error.errorMessage);
    });

    it('Method reloadKeywordList SHOULD call service and set correct values WHEN service return empty keywordList', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.keywordList = [];
        initKeywordForm();
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of([]));
        spyOn(underTest, 'createKeywordListForm').and.callThrough();

        // when
        underTest.reloadKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.createKeywordListForm).not.toHaveBeenCalled();
        expect(underTest.keywordList).toEqual([]);
        expect(underTest.isNodata).toBeTruthy();
        expect(underTest.keywordForm.get('keywordList').value).toEqual([]);
    });

    it('Method reloadKeywordList SHOULD call service and set correct values WHEN called', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.keywordList = [];
        initKeywordForm();
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of(keywordList));
        spyOn(underTest, 'createKeywordListForm').and.callThrough();

        // when
        underTest.reloadKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.createKeywordListForm).toHaveBeenCalledTimes(keywordList.length);
        expect(underTest.keywordList).toEqual(keywordList);
        expect(underTest.keywordListControl.length).toBe(keywordList.length);
    });

    it('Method reloadKeywordList SHOULD set correct values WHEN service return error', () => {
        // given
        underTest.countryCode = 'MY';
        initKeywordForm();
        const mockError = {error: {errorMessage: 'error'}};
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(throwError(mockError));
        spyOn(mockAlertsService, 'showError').and.stub();

        // when
        underTest.reloadKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockAlertsService.showError).toHaveBeenCalledWith(mockError.error.errorMessage);
    });

    it('Method addNewKeywordList SHOULD update form validator WHEN called', () => {
        // given
        initKeywordForm();
        underTest.isAddnew = false;
        spyOn(underTest.newListNameControl, 'setValidators').and.callThrough();
        spyOn(underTest.newListKeywordsControl, 'setValidators').and.callThrough();
        spyOn(underTest.newListNameControl, 'updateValueAndValidity').and.callThrough();
        spyOn(underTest.newListKeywordsControl, 'updateValueAndValidity').and.callThrough();

        // when
        underTest.addNewKeywordList();

        // then
        expect(underTest.isAddnew).toBeTruthy();
        expect(underTest.newListNameControl.setValidators).toHaveBeenCalledWith(Validators.required);
        expect(underTest.newListKeywordsControl.setValidators).toHaveBeenCalledWith(Validators.required);
        expect(underTest.newListNameControl.updateValueAndValidity).toHaveBeenCalled();
        expect(underTest.newListKeywordsControl.updateValueAndValidity).toHaveBeenCalled();
    });

    it('Method cancelNewKeywordList SHOULD update form validator WHEN called', () => {
        // given
        initKeywordForm();
        underTest.isAddnew = true;
        spyOn(underTest.newListNameControl, 'clearValidators').and.callThrough();
        spyOn(underTest.newListKeywordsControl, 'clearValidators').and.callThrough();
        spyOn(underTest.newListNameControl, 'updateValueAndValidity').and.callThrough();
        spyOn(underTest.newListKeywordsControl, 'updateValueAndValidity').and.callThrough();

        // when
        underTest.cancelNewKeywordList();

        // then
        expect(underTest.isAddnew).toBeFalsy();
        expect(underTest.newListNameControl.clearValidators).toHaveBeenCalled();
        expect(underTest.newListKeywordsControl.clearValidators).toHaveBeenCalled();
        expect(underTest.newListNameControl.updateValueAndValidity).toHaveBeenCalled();
        expect(underTest.newListKeywordsControl.updateValueAndValidity).toHaveBeenCalled();
    });

    it('Method editListName SHOULD show edit form WHEN called', () => {
        // given
        const index = 0;
        const inputField = document.createElement('input');
        inputField.id = 'category-input-' + index;
        const listName = document.createElement('div');
        listName.id = 'category-' + index;
        listName.textContent = 'keyword1';
        document.body.appendChild(inputField);
        document.body.appendChild(listName);
        spyOn(document, 'getElementById').and.callThrough();

        // when
        underTest.editListName(index);

        // then
        expect(document.getElementById).toHaveBeenCalledWith('category-input-' + index);
        expect(document.getElementById).toHaveBeenCalledWith('category-' + index);
        expect(inputField.classList.contains('hidden')).toBeFalsy();
        expect(listName.classList.contains('hidden')).toBeTruthy();
        expect(inputField.value).toBe(listName.textContent);

        document.body.removeChild(inputField);
        document.body.removeChild(listName);
    });

    it('Method closeEdit SHOULD hide edit form WHEN called', () => {
        // given
        const index = 0;
        const inputField = document.createElement('input');
        inputField.id = 'category-input-' + index;
        const listName = document.createElement('div');
        listName.id = 'category-' + index;
        listName.textContent = 'keyword1';
        document.body.appendChild(inputField);
        document.body.appendChild(listName);
        spyOn(document, 'getElementById').and.callThrough();

        // when
        underTest.closeEdit(index);

        // then
        expect(document.getElementById).toHaveBeenCalledWith('category-input-' + index);
        expect(document.getElementById).toHaveBeenCalledWith('category-' + index);
        expect(inputField.classList.contains('hidden')).toBeTruthy();
        expect(listName.classList.contains('hidden')).toBeFalsy();

        document.body.removeChild(inputField);
        document.body.removeChild(listName);
    });

    it('Method saveKeywords SHOULD update keywordList WHEN called',() => {
        // given
        const index = 0;
        underTest.keywordForm = new UntypedFormBuilder().group({
            keywordList: new UntypedFormArray([
                new UntypedFormBuilder().group({
                    id: new UntypedFormControl(keywordList[0].id),
                    category: new UntypedFormControl(keywordList[0].category),
                    keywords: new UntypedFormControl(keywordList[0].keywords)
                }),
            ]),
            newListName: new UntypedFormControl(null, Validators.required),
            newListKeywords: new UntypedFormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = ['keyword7', 'keyword8', 'keyword9'];
        const payload = {
            category: keywordList[0].category,
            keywords: mockEvent
        };
        spyOn(mockSerpMonitoringService, 'updateKeywordList').and.returnValue(of(null));
        spyOn(underTest, 'reloadKeywordList').and.stub();

        // when
        underTest.saveKeywords(mockEvent, index);

        // then
        expect(mockSerpMonitoringService.updateKeywordList).toHaveBeenCalledWith(keywordList[0].id, payload);
        expect(underTest.reloadKeywordList).toHaveBeenCalled();
    });

    it('Method saveKeywords SHOULD not update keywordList WHEN called and error occurred', () => {
        // given
        const index = 0;
        underTest.keywordForm = new UntypedFormBuilder().group({
            keywordList: new UntypedFormArray([
                new UntypedFormBuilder().group({
                    id: new UntypedFormControl(keywordList[0].id),
                    category: new UntypedFormControl(keywordList[0].category),
                    keywords: new UntypedFormControl(keywordList[0].keywords)
                })
            ]),
            newListName: new UntypedFormControl(null, Validators.required),
            newListKeywords: new UntypedFormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = null;
        const payload = {
            category: keywordList[0].category,
            keywords: mockEvent
        };
        const mockError = {error: {errorMessage: 'error'}};
        spyOn(mockSerpMonitoringService, 'updateKeywordList').and.returnValue(throwError(mockError));
        spyOn(mockAlertsService, 'showError').and.stub();

        // when
        underTest.saveKeywords(mockEvent, index);

        // then
        expect(mockSerpMonitoringService.updateKeywordList).toHaveBeenCalledWith(keywordList[0].id, payload);
        expect(mockAlertsService.showError).toHaveBeenCalledWith(mockError.error.errorMessage);
    });

    it('Method saveKeywords SHOULD not update keywordList WHEN called',  fakeAsync(() => {
        // given
        const index = 0;
        underTest.keywordForm = new UntypedFormBuilder().group({
            keywordList: new UntypedFormArray([
                new UntypedFormBuilder().group({
                    id: new UntypedFormControl(1),
                    category: new UntypedFormControl('keyword1'),
                    keywords: new UntypedFormControl(['keyword1', 'keyword2', 'keyword3'])
                }),
                new UntypedFormBuilder().group({
                    id: new UntypedFormControl(2),
                    category: new UntypedFormControl('keyword2'),
                    keywords: new UntypedFormControl(['keyword4', 'keyword5', 'keyword6'])
                })
            ]),
            newListName: new UntypedFormControl(null, Validators.required),
            newListKeywords: new UntypedFormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = [];
        spyOn(underTest, 'reloadKeywordList').and.stub();

        // when
        underTest.saveKeywords(mockEvent, index);
        tick();

        // then
        expect(underTest.reloadKeywordList).toHaveBeenCalled();
        expect(underTest.keywordListControl.length).toBe(2);
    }));

    it('Method cancelEditListName SHOULD reset category value WHEN called', () => {
        // given
        const index = 0;
        underTest.keywordList = keywordList;
        initKeywordForm();
        const keywordListControl = underTest.keywordListControl;
        keywordListControl.push(underTest.createKeywordListForm(keywordList[0]));
        spyOn(underTest.keywordListControl.at(index), 'patchValue').and.callThrough();
        spyOn(underTest, 'closeEdit').and.stub();

        // when
        underTest.cancelEditListName(index);

        // then
        expect(underTest.keywordListControl.at(index).get('category').value).toBe(underTest.keywordList[index].category);
        expect(underTest.closeEdit).toHaveBeenCalledWith(index);
    });

    it('Method deleteKeywordList SHOULD show confirm dialog WHEN called', () => {
        // given
        const index = 0;
        spyOn(underTest, 'setupConfirmDeletePopupConfig').and.stub();

        // when
        underTest.deletedKeywordList(index);

        // then
        expect(underTest.setupConfirmDeletePopupConfig).toHaveBeenCalledWith(index);
    });

    it('Method saveSetting SHOULD save setting and show success message WHEN called', () => {
        // given
        initSettingForm();
        underTest.countryCode = 'ID';
        const payload = {
            countryCode: underTest.countryCode,
            city: underTest.settingForm.get('city').value,
            frequency: underTest.settingForm.get('frequency').value,
            status: 'ENABLE'
        };
        spyOn(mockSerpMonitoringService, 'saveSetting').withArgs(payload).and.returnValue(of(null));
        spyOn(mockAlertsService, 'showSuccess').and.stub();

        // when
        underTest.saveSetting();

        // then
        expect(mockSerpMonitoringService.saveSetting).toHaveBeenCalledWith(payload);
        expect(mockAlertsService.showSuccess).toHaveBeenCalledWith(SAVE_SETTING_SUCCESS_MSG);
    });

    it('Method saveSetting SHOULD show error message WHEN called and error occurred', () => {
        // given
        initSettingForm();
        underTest.countryCode = 'ID';
        const payload = {
            countryCode: underTest.countryCode,
            city: underTest.settingForm.get('city').value,
            frequency: underTest.settingForm.get('frequency').value,
            status: 'ENABLE'
        };
        const mockError = {error: {errorMessage: 'error'}};
        spyOn(mockSerpMonitoringService, 'saveSetting').withArgs(payload).and.returnValue(throwError(mockError));
        spyOn(mockAlertsService, 'showError').and.stub();

        // when
        underTest.saveSetting();

        // then
        expect(mockSerpMonitoringService.saveSetting).toHaveBeenCalledWith(payload);
        expect(mockAlertsService.showError).toHaveBeenCalledWith(SAVE_SETTING_FAILED_MSG);
    });

    it('Method setupConfirmDeletePopupConfig SHOULD set correct values WHEN called', () => {
        // given
        const index = 0;
        underTest.confirmDeletePopupConfig = new PopupConfiguration();
        underTest.isShowConfirmDeletePopup = false;

        // when
        underTest.setupConfirmDeletePopupConfig(index);

        // then
        expect(underTest.confirmDeletePopupConfig.title).toBe('Delete');
        expect(underTest.confirmDeletePopupConfig.message).toBe(`Are you sure you'd like to delete the keyword list?`);
        expect(underTest.confirmDeletePopupConfig.actionConfirmationButtonName).toBe('Yes');
        expect(underTest.confirmDeletePopupConfig.actionCancellationButtonName).toBe('No');
        expect(underTest.confirmDeletePopupConfig.isActionConfirmationButtonLeft).toBeFalsy();
        expect(underTest.confirmDeletePopupConfig.itemIndex).toBe(index);
        expect(underTest.isShowConfirmDeletePopup).toBeTruthy();
    });

    it('Method confirmDelete SHOULD delete keyword list WHEN called', () => {
        // given
        initKeywordForm();
        underTest.keywordListControl.push(underTest.createKeywordListForm(keywordList[0]));
        underTest.keywordListControl.push(underTest.createKeywordListForm(keywordList[1]));
        const mockEvent = true;
        const index = 0;
        underTest.confirmDeletePopupConfig = new PopupConfiguration();
        underTest.confirmDeletePopupConfig.itemIndex = index;
        underTest.keywordList = keywordList;
        underTest.isNodata = false;
        underTest.isShowConfirmDeletePopup = true;
        const keywordId = underTest.keywordListControl.at(index).get('id').value;
        spyOn(underTest.keywordListControl, 'removeAt').and.callThrough();
        spyOn(underTest, 'setupConfirmDeletePopupConfig').and.stub();
        spyOn(mockSerpMonitoringService, 'deleteKeywordList').withArgs(keywordId).and.returnValue(of(null));

        // when
        underTest.confirmDelete(mockEvent);

        // then
        expect(underTest.keywordListControl.removeAt).toHaveBeenCalledWith(index);
        expect(mockSerpMonitoringService.deleteKeywordList).toHaveBeenCalledWith(keywordId);
        expect(underTest.isNodata).toBeFalsy();
        expect(underTest.isShowConfirmDeletePopup).toBeFalsy();
        expect(underTest.keywordListControl.length).toBe(1);
    });

    it('Method confirmDelete SHOULD not delete keyword list WHEN called', () => {
        // given
        initKeywordForm();
        const mockEvent = false;
        const index = 0;
        underTest.confirmDeletePopupConfig = new PopupConfiguration();
        underTest.confirmDeletePopupConfig.itemIndex = index;
        underTest.keywordList = keywordList;
        underTest.isNodata = false;
        underTest.isShowConfirmDeletePopup = true;
        spyOn(underTest.keywordListControl, 'removeAt').and.callThrough();
        spyOn(underTest, 'setupConfirmDeletePopupConfig').and.stub();

        // when
        underTest.confirmDelete(mockEvent);

        // then
        expect(underTest.keywordListControl.removeAt).not.toHaveBeenCalled();
        expect(underTest.isNodata).toBe(false);
        expect(underTest.isShowConfirmDeletePopup).toBeFalsy();
    });

    it('Method toggleChange SHOULD set correct values WHEN called', () => {
        // given
        initSettingForm();
        underTest.cities = cities;
        underTest.settingForm.get('isMonitoringEnabled').setValue(false);
        underTest.settingForm.get('city').setValue('Majene');
        const mockEvent: MatSlideToggleChange = {
            source: null,
            checked: false
        };
        spyOn(underTest, 'saveSetting').and.stub();

        // when
        underTest.toggleChange(mockEvent);

        // then
        expect(underTest.settingForm.get('isMonitoringEnabled').value).toBe(false);
        expect(underTest.settingForm.get('city').value).toBe('Majene');
        expect(underTest.saveSetting).toHaveBeenCalled();
    });

    it('Method toggleChange SHOULD not set correct values WHEN called', () => {
        // given
        initSettingForm();
        underTest.cities = cities;
        underTest.settingForm.get('isMonitoringEnabled').setValue(true);
        underTest.settingForm.get('city').setValue('Majene');
        const mockEvent: MatSlideToggleChange = {
            source: null,
            checked: true
        };
        spyOn(underTest, 'saveSetting').and.stub();

        // when
        underTest.toggleChange(mockEvent);

        // then
        expect(underTest.settingForm.get('isMonitoringEnabled').value).toBe(true);
        expect(underTest.settingForm.get('city').value).toBe('Majene');
        expect(underTest.saveSetting).not.toHaveBeenCalled();
    });

    function initKeywordForm() {
        underTest.keywordForm = mockFormBuilder.group({
            keywordList: new UntypedFormArray([]),
            newListName: new UntypedFormControl(null, Validators.required),
            newListKeywords: new UntypedFormControl(null, Validators.required)
        }) as any;
    }

    function initSettingForm() {
        underTest.settingForm = mockFormBuilder.group({
            isMonitoringEnabled: new UntypedFormControl(setting.status),
            city: new UntypedFormControl(setting.city),
            frequency: new UntypedFormControl(setting.frequency)
        }) as any;
    }

});

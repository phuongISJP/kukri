import {inject, TestBed} from '@angular/core/testing';
import {
    AlertsService,
    KeywordList, KeywordListPayload,
    PopupConfiguration,
    SerpMonitoringService
} from '../../../../../app';
import {ActivatedRoute} from '@angular/router';
import {FormArray, FormBuilder, FormControl, Validators} from '@angular/forms';
import {
    SerpTabContentComponent
} from '../../../../../app/istools/partner-site';
import {Observable, of, throwError} from 'rxjs';

class MockActivatedRoute {
    queryParams = of({countryCode: 'MY'});
}

class MockSerpMonitoringService {
    getKeywordList(): Observable<any> {
        return of([]);
    }

    createKeywordList(): Observable<any> {
        return of(null);
    }

    updateKeywordList(): Observable<any> {
        return of(null);
    }

    getSetting(): Observable<any> {
        return of({});
    }

    getCities(): Observable<any> {
        return of([]);
    }

    saveSetting(): Observable<any> {
        return of(null);
    }

    deleteKeywordList(): Observable<any> {
        return of(null);
    }
}

class MockAlertsService {
    showSuccess() {}

    showError() {}
}

describe('SerpTabContentComponent Test', () => {
    let underTest: SerpTabContentComponent;
    const mockSerpMonitoringService = new MockSerpMonitoringService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockFormBuilder = new FormBuilder();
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
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
                {provide: FormBuilder, useValue: mockFormBuilder},
                {provide: AlertsService, useValue: mockAlertsService}
            ]
        });
    });
    beforeEach(
        inject([SerpMonitoringService, ActivatedRoute, FormBuilder, AlertsService],
            (
                serpMonitoringService: SerpMonitoringService,
                activatedRoute: ActivatedRoute,
                formBuilder: FormBuilder,
                alertsService: AlertsService
            ) => {
                underTest = new SerpTabContentComponent(serpMonitoringService, activatedRoute, formBuilder, alertsService);
            })
    );

    it('Method keywordListControl SHOULD return the FormArray control for keywordList', () => {
        // given
        initKeywordForm();

        // when
        const keywordListControl = underTest.keywordListControl;

        // then
        expect(keywordListControl).toBeTruthy();
        expect(keywordListControl instanceof FormArray).toBe(true);
    });

    it('Method newListNameControl SHOULD return the control for newListName', () => {
        // given
        initKeywordForm();

        // when
        const newListNameControl = underTest.newListNameControl;

        // then
        expect(newListNameControl).toBeTruthy();
        expect(newListNameControl instanceof FormControl).toBe(true);
    });

    it('Method newListKeywordsControl SHOULD return the control for newListKeywords', () => {
        // given
        initKeywordForm();

        // when
        const newListKeywordsControl = underTest.newListKeywordsControl;

        // then
        expect(newListKeywordsControl).toBeTruthy();
        expect(newListKeywordsControl instanceof FormControl).toBe(true);
    });

    it('Method ngOnInit SHOULD initialize form and called correct method WHEN component initialize', () => {
        // given
        const queryParams = {countryCode: 'ID'};
        queryParams.countryCode = 'ID';
        underTest.countryCode = 'ID';
        mockActivatedRoute.queryParams = of(queryParams);
        spyOn(underTest, 'initForm').and.stub();
        spyOn(underTest, 'getSerpMonitoringData').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initForm).toHaveBeenCalled();
        expect(underTest.getSerpMonitoringData).toHaveBeenCalled();
    });

    it('Method initForm SHOULD initialize correct forms WHEN called', () => {
        // given
        underTest.keywordForm = null;
        underTest.settingForm = null;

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
        spyOn(mockSerpMonitoringService, 'createKeywordList').withArgs(payload).and.returnValue(throwError('error'));

        // when
        underTest.saveNewKeywordList(mockEvent);

        // then
        expect(mockSerpMonitoringService.createKeywordList).toHaveBeenCalledWith(payload);
        expect(underTest.isFailed).toBeTruthy();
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
        expect(underTest.settingForm.get('isMonitoringEnabled').value).toBe(setting.status === 'ENABLE');
        expect(underTest.settingForm.get('frequency').value).toBe(setting.frequency);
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
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(throwError('error'));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));
        spyOn(mockSerpMonitoringService, 'getSetting').and.returnValue(of(setting));

        // when
        underTest.getSerpMonitoringData();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getSetting).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isLoading).toBeFalsy();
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
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(throwError('error'));

        // when
        underTest.reloadKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isFailed).toBeTruthy();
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

    it( 'Method saveKeywords SHOULD update keywordList WHEN called', async () => {
        // given
        const index = 0;
        underTest.keywordForm = new FormBuilder().group({
            keywordList: new FormArray([
                new FormBuilder().group({
                    id: new FormControl(keywordList[0].id),
                    category: new FormControl(keywordList[0].category),
                    keywords: new FormControl(keywordList[0].keywords)
                }),
                new FormBuilder().group({
                    id: new FormControl(keywordList[1].id),
                    category: new FormControl(keywordList[1].category),
                    keywords: new FormControl(keywordList[1].keywords)
                })
            ]),
            newListName: new FormControl(null, Validators.required),
            newListKeywords: new FormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = ['keyword7', 'keyword8', 'keyword9'];
        const payload = {
            category: keywordList[0].category,
            keywords: mockEvent
        };
        spyOn( mockSerpMonitoringService, 'updateKeywordList' ).and.returnValue( of( null ) );
        spyOn(underTest, 'reloadKeywordList').and.stub();
        spyOn(underTest.keywordListControl.at(index).get('category'), 'patchValue').and.callThrough();

        // when
        underTest.saveKeywords( mockEvent, index );

        // then
        expect( mockSerpMonitoringService.updateKeywordList ).toHaveBeenCalledWith( keywordList[0].id, payload );
        expect( underTest.reloadKeywordList ).toHaveBeenCalled();
        expect( underTest.keywordList[index].keywords ).toEqual( mockEvent );
        expect( underTest.keywordListControl.at(index).get('category').patchValue ).toHaveBeenCalledWith( keywordList[0].category );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it('Method saveKeywords SHOULD not update keywordList WHEN called and error occurred', () => {
        // given
        const index = 0;
        underTest.keywordForm = new FormBuilder().group({
            keywordList: new FormArray([
                new FormBuilder().group({
                    id: new FormControl(keywordList[0].id),
                    category: new FormControl(keywordList[0].category),
                    keywords: new FormControl(keywordList[0].keywords)
                })
            ]),
            newListName: new FormControl(null, Validators.required),
            newListKeywords: new FormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = ['keyword1', 'keyword2', 'keyword3'];
        const payload = {
            category: keywordList[0].category,
            keywords: mockEvent
        };
        spyOn(mockSerpMonitoringService, 'updateKeywordList').and.returnValue(throwError('error'));

        // when
        underTest.saveKeywords(mockEvent, index);

        // then
        expect(mockSerpMonitoringService.updateKeywordList).toHaveBeenCalledWith(keywordList[0].id, payload);
        expect(underTest.isFailed).toBeTruthy();
    });

    it('Method saveKeywords SHOULD not update keywordList WHEN called', () => {
        // given
        const index = 0;
        underTest.keywordForm = new FormBuilder().group({
            keywordList: new FormArray([
                new FormBuilder().group({
                    id: new FormControl(keywordList[0].id),
                    category: new FormControl(keywordList[0].category),
                    keywords: new FormControl(keywordList[0].keywords)
                }),
                new FormBuilder().group({
                    id: new FormControl(keywordList[1].id),
                    category: new FormControl(keywordList[1].category),
                    keywords: new FormControl(keywordList[1].keywords)
                })
            ]),
            newListName: new FormControl(null, Validators.required),
            newListKeywords: new FormControl(null, Validators.required)
        }) as any;
        underTest.keywordList = keywordList;
        const mockEvent = [];
        spyOn(underTest, 'reloadKeywordList').and.stub();

        // when
        underTest.saveKeywords(mockEvent, index);

        // then
    });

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
        expect(mockAlertsService.showSuccess).toHaveBeenCalled();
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
        spyOn(mockSerpMonitoringService, 'saveSetting').withArgs(payload).and.returnValue(throwError('error'));
        spyOn(mockAlertsService, 'showError').and.stub();

        // when
        underTest.saveSetting();

        // then
        expect(mockSerpMonitoringService.saveSetting).toHaveBeenCalledWith(payload);
        expect(underTest.isFailed).toBeTruthy();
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
        expect(underTest.isNodata).toBe(underTest.keywordListControl.length === 0);
        expect(underTest.isShowConfirmDeletePopup).toBeFalsy();
        expect(underTest.keywordListControl.length).toBe(keywordList.length - 1);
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

    function initKeywordForm() {
        underTest.keywordForm = new FormBuilder().group({
            keywordList: new FormArray([]),
            newListName: new FormControl(null, Validators.required),
            newListKeywords: new FormControl(null, Validators.required)
        }) as any;
    }

    function initSettingForm() {
        underTest.settingForm = new FormBuilder().group({
            isMonitoringEnabled: new FormControl(setting.status),
            city: new FormControl(setting.city),
            frequency: new FormControl(setting.frequency)
        }) as any;
    }

});

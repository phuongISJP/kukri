import {inject, TestBed} from '@angular/core/testing';
import {KeywordList, PopupConfiguration, SerpMonitoringService} from '../../../../../app';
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

    getCities(): Observable<any> {
        return of([]);
    }
}

describe('SerpTabContentComponent Test', () => {
    let underTest: SerpTabContentComponent;
    const mockSerpMonitoringService = new MockSerpMonitoringService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockFormBuilder = new FormBuilder();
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
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {provide: SerpMonitoringService, useValue: mockSerpMonitoringService},
                {provide: ActivatedRoute, useValue: mockActivatedRoute},
                {provide: FormBuilder, useValue: mockFormBuilder},
            ]
        });
    });
    beforeEach(
        inject([SerpMonitoringService, ActivatedRoute, FormBuilder],
            (
                serpMonitoringService: SerpMonitoringService,
                activatedRoute: ActivatedRoute,
                formBuilder: FormBuilder,
            ) => {
                underTest = new SerpTabContentComponent(serpMonitoringService, activatedRoute, formBuilder);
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
        spyOn(underTest, 'getKeywordList').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initForm).toHaveBeenCalled();
        expect(underTest.getKeywordList).toHaveBeenCalled();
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

    it('createKeywordListForm SHOULD return a FormGroup with correct values', () => {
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

    it('Method getKeywordList SHOULD call service and set correct values WHEN called', () => {
        // given
        underTest.countryCode = 'MY';
        underTest.keywordList = [];
        underTest.cities = [];
        initKeywordForm();
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of(keywordList));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));
        spyOn(underTest, 'createKeywordListForm').and.callThrough();

        // when
        underTest.getKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.createKeywordListForm).toHaveBeenCalledTimes(keywordList.length);
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.keywordList).toEqual(keywordList);
        expect(underTest.keywordForm.get('keywordList').value).toEqual(keywordList);
        expect(underTest.cities).toEqual(cities);
    });

    it('Method getKeywordList SHOULD set correct values WHEN service return empty keywordList', () => {
        // given
        underTest.countryCode = 'MY';
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(of([]));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));

        // when
        underTest.getKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isNodata).toBeTruthy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.keywordList).toEqual([]);
        expect(underTest.cities).toEqual(cities);
    });

    it('Method getKeywordList SHOULD set correct values WHEN service return error', () => {
        // given
        underTest.countryCode = 'MY';
        spyOn(mockSerpMonitoringService, 'getKeywordList').and.returnValue(throwError('error'));
        spyOn(mockSerpMonitoringService, 'getCities').and.returnValue(of(cities));

        // when
        underTest.getKeywordList();

        // then
        expect(mockSerpMonitoringService.getKeywordList).toHaveBeenCalledWith(underTest.countryCode);
        expect(mockSerpMonitoringService.getCities).toHaveBeenCalledWith(underTest.countryCode);
        expect(underTest.isLoading).toBeFalsy();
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

    it('Method saveKeywords SHOULD update keywordList WHEN called', () => {
        // given
        const index = 0;
        const event = ['keyword1', 'keyword2', 'keyword3'];
        underTest.keywordList = keywordList;
        initKeywordForm();
        const keywordListControl = underTest.keywordListControl;
        keywordListControl.push(underTest.createKeywordListForm(keywordList[0]));
        spyOn(underTest, 'closeEdit').and.stub();

        // when
        underTest.saveKeywords(event, index);

        // then
        expect(underTest.keywordList[index].category).toBe(underTest.keywordListControl.at(index).get('category').value);
        expect(underTest.keywordList[index].keywords).toEqual(event);
        expect(underTest.closeEdit).toHaveBeenCalledWith(index);
    });

    it('Method cancelEditListName SHOULD reset category value WHEN called', () => {
        // given
        const index = 0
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
        underTest.saveSettingSuccess = false;
        underTest.successMessage = '';

        // when
        underTest.saveSetting();

        // then
        expect(underTest.saveSettingSuccess).toBeTruthy();
        expect(underTest.successMessage).toBe('Setting saved successfully');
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
        const mockEvent = true;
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
        expect(underTest.keywordListControl.removeAt).toHaveBeenCalledWith(index);
        expect(underTest.isNodata).toBe(underTest.keywordListControl.length === 0);
        expect(underTest.isShowConfirmDeletePopup).toBeFalsy();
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

});

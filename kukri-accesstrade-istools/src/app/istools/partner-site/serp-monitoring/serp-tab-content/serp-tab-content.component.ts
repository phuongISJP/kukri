import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {FREQUENCIES, KeywordList, PopupConfiguration, SerpMonitoringService} from '../../../../shared';
import {ActivatedRoute} from '@angular/router';
import {animate, style, transition, trigger} from '@angular/animations';
import {forkJoin} from 'rxjs';
import * as uuid from 'uuid';

@Component({
    selector: 'app-serp-tab-content',
    templateUrl: './serp-tab-content.component.html',
    styleUrls: ['./serp-tab-content.component.scss'],
    animations: [
        trigger('fadeOut', [
            transition(':leave', [
                style({opacity: 1}),
                animate('0.5s ease-out', style({opacity: 0}))
            ])
        ])
    ]
})

export class SerpTabContentComponent implements OnInit {
    @Input() countryCode: string;
    keywordForm: FormGroup;
    settingForm: FormGroup;
    frequencies = FREQUENCIES;
    keywordList: KeywordList[] = [];
    isAddnew = false;
    isNodata = false;
    confirmDeletePopupConfig: PopupConfiguration = new PopupConfiguration();
    isShowConfirmDeletePopup: boolean;
    isLoading: boolean;
    cities: string[] = [];
    successMessage: string;
    saveSettingSuccess = false;

    constructor(
        private serpMonitoringService: SerpMonitoringService,
        private activatedRoute: ActivatedRoute,
        private formBuilder: FormBuilder,
    ) {
    }

    get keywordListControl() {
        return (this.keywordForm.get('keywordList') as FormArray);
    }

    get newListNameControl() {
        return this.keywordForm.get('newListName');

    }

    get newListKeywordsControl() {
        return this.keywordForm.get('newListKeywords');
    }

    ngOnInit(): void {
        this.initForm();
        this.activatedRoute.queryParams.subscribe(params => {
            if (params.countryCode === this.countryCode) {
                this.getKeywordList();
            }
        });
    }

    initForm() {
        this.keywordForm = this.formBuilder.group({
            newListName: new FormControl(null, Validators.required),
            newListKeywords: new FormControl(null, Validators.required),
            keywordList: this.formBuilder.array([])
        });
        this.settingForm = this.formBuilder.group({
            settingId: new FormControl(0, Validators.required),
            isMonitoringEnabled: new FormControl(false),
            city: new FormControl(null, Validators.required),
            frequency: new FormControl(this.frequencies[0].value),
        });
    }

    createKeywordListForm(keywordList: KeywordList): FormGroup {
        return this.formBuilder.group({
            id: new FormControl(keywordList.id),
            category: new FormControl(keywordList.category, Validators.required),
            keywords: new FormControl(keywordList.keywords, Validators.required),
        });
    }

    getKeywordList() {
        this.isLoading = true;
        forkJoin([
            this.serpMonitoringService.getKeywordList(this.countryCode),
            this.serpMonitoringService.getCities(this.countryCode)
        ]).subscribe({
            next: ([keywordListResponse, citiesResponse]) => {
                this.keywordList = keywordListResponse;
                this.isNodata = this.keywordList.length === 0;
                this.keywordList.forEach(keyword => {
                    if (!this.keywordListControl.controls.some(control => control.get('id').value === keyword.id)) {
                        this.keywordListControl.push(this.createKeywordListForm(keyword));
                    }
                });
                this.cities = citiesResponse;
                this.isLoading = false;
            },
            error: (error) => {
                this.isLoading = false;
            }
        });
    }

    addNewKeywordList() {
        this.isAddnew = true;
        this.newListNameControl.setValidators(Validators.required);
        this.newListKeywordsControl.setValidators(Validators.required);
        this.newListNameControl.updateValueAndValidity();
        this.newListKeywordsControl.updateValueAndValidity();
    }

    cancelNewKeywordList() {
        this.isAddnew = false;
        this.newListNameControl.clearValidators();
        this.newListKeywordsControl.clearValidators();
        this.newListNameControl.updateValueAndValidity();
        this.newListKeywordsControl.updateValueAndValidity();
        this.newListNameControl.reset();
    }

    saveNewKeywordList($event: string[]) {
        const payload: KeywordList = {
            id: uuid.v4(),
            category: this.newListNameControl.value,
            keywords: $event
        };
        // TODO: call API to save new keyword list, must change logic
        this.keywordList.unshift(payload);
        this.keywordListControl.insert(0, this.createKeywordListForm(payload));
        this.isAddnew = false;
    }

    editListName(index: number) {
        const inputField = <HTMLInputElement>document.getElementById('category-input-' + index);
        const listName = document.getElementById('category-' + index);
        if (inputField && listName) {
            inputField.classList.remove('hidden');
            listName.classList.add('hidden');
            inputField.value = listName.textContent;
        }
    }

    saveKeywords($event: any, index: number) {
        // TODO: collect data & call API to save keywords
        this.keywordList[index].category = this.keywordListControl.at(index).get('category').value;
        this.keywordList[index].keywords = $event;
        this.closeEdit(index);
    }

    cancelEditListName(index: number) {
        this.keywordListControl.at(index).patchValue({category: this.keywordList[index].category});
        this.closeEdit(index);
    }

    deletedKeywordList(index: number) {
        this.setupConfirmDeletePopupConfig(index);
    }

    saveSetting() {
        this.saveSettingSuccess = !this.saveSettingSuccess;
        this.successMessage = 'Setting saved successfully';
        // TODO: call API to save setting
    }

    closeEdit(index: number) {
        const inputField = <HTMLInputElement>document.getElementById('category-input-' + index);
        const listName = document.getElementById('category-' + index);
        if (inputField && listName) {
            inputField.classList.add('hidden');
            listName.classList.remove('hidden');
        }
    }

    setupConfirmDeletePopupConfig(index: number) {
        this.confirmDeletePopupConfig.title = 'Delete';
        this.confirmDeletePopupConfig.message = `Are you sure you'd like to delete the keyword list?`;
        this.confirmDeletePopupConfig.actionConfirmationButtonName = 'Yes';
        this.confirmDeletePopupConfig.actionCancellationButtonName = 'No';
        this.confirmDeletePopupConfig.isActionConfirmationButtonLeft = false;
        this.confirmDeletePopupConfig.itemIndex = index;
        this.isShowConfirmDeletePopup = true;
    }

    confirmDelete($event: boolean) {
        if ($event) {
            this.keywordListControl.removeAt(this.confirmDeletePopupConfig.itemIndex);
            this.isNodata = this.keywordListControl.length === 0;
            this.isShowConfirmDeletePopup = false;
        } else {
            this.isShowConfirmDeletePopup = false;
        }
    }
}

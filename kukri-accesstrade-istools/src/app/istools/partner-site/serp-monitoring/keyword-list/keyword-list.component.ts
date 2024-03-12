import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {animate, style, transition, trigger} from '@angular/animations';

@Component({
    selector: 'app-keyword-list',
    templateUrl: './keyword-list.component.html',
    styleUrls: ['./keyword-list.component.scss'],
    animations: [
        trigger('fadeOut', [
            transition(':leave', [
                style({opacity: 1}),
                animate('0.3s ease-out', style({opacity: 0}))
            ])
        ])
    ]
})
export class KeywordListComponent implements OnInit {
    @Input() initKeywords: string[] = [];
    @Input() isShowEdit = false;
    @Input() keywordFormValid = true;
    @Output() clickApply: EventEmitter<any> = new EventEmitter<any>();
    @Output() clickEdit: EventEmitter<any> = new EventEmitter<any>();
    @Output() clickDelete: EventEmitter<any> = new EventEmitter<any>();
    @Output() clickCancel: EventEmitter<any> = new EventEmitter<any>();
    addKeywordForm: FormGroup;
    keywords: string[] = [];

    constructor() {

    }

    ngOnInit(): void {
        this.initAddKeywordForm();
        this.keywords = [...this.initKeywords];
        if (this.keywords.length === 0) {
            this.isShowEdit = true;
        }
    }

    initAddKeywordForm() {
        this.addKeywordForm = new FormGroup({
            keyword: new FormControl(null, Validators.required),
        });
    }

    showEdit() {
        // TODO: must check again when integrate API
        this.keywords = [...this.initKeywords];
        this.isShowEdit = true;
        this.clickEdit.emit();
    }

    keywordTransform(keywords: string) {
        return keywords.split(/[,\n]/).map(keyword => keyword.trim());
    }

    addKeyword() {
        const keyword = this.addKeywordForm.get('keyword').value;
        const keywordList = this.keywordTransform(keyword);
        this.keywords = this.keywords.concat(keywordList);
        this.keywords = this.keywords.filter((word, index, self) => {
            return word && self.indexOf(word) === index;
        });
        this.addKeywordForm.reset();
    }

    removeKeyword(index: number) {
        this.keywords.splice(index, 1);
        if (this.keywords.length === 0) {
            this.isShowEdit = true;
        }
    }

    undoEdit() {
        this.keywords = [...this.initKeywords];
        this.addKeywordForm.reset();
        this.closeEdit();
    }

    applyEdit() {
        if (this.addKeywordForm.valid) { this.addKeyword(); }
        this.clickApply.emit(this.keywords);
        this.closeEdit();
    }

    deleteRow() {
        this.clickDelete.emit();
    }

    closeEdit() {
        this.isShowEdit = false;
        this.clickCancel.emit();
    }
}

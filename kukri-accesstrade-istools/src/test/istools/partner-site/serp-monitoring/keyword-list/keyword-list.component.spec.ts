import {KeywordListComponent} from '../../../../../app/istools/partner-site';
import {inject, TestBed} from '@angular/core/testing';
import {FormControl, FormGroup, Validators} from '@angular/forms';

describe('KeywordListComponent Test', () => {
    let underTest: KeywordListComponent;
    const initKeywords = ['keyword1', 'keyword2'];
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: []
        });
    });
    beforeEach(
        inject([],
            () => {
                underTest = new KeywordListComponent();
            })
    );

    it('Method ngOnInit SHOULD initialize form and set correct values WHEN component initialize', () => {
        // given
        underTest.initKeywords = initKeywords;
        spyOn(underTest, 'initAddKeywordForm').and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initAddKeywordForm).toHaveBeenCalled();
        expect(underTest.keywords).toEqual(initKeywords);
        expect(underTest.isShowEdit).toBeFalsy();
    });

    it('Method ngOnInit SHOULD show edit form WHEN component initialize and keywords is empty', () => {
        // given
        underTest.initKeywords = [];
        spyOn(underTest, 'initAddKeywordForm').and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.initAddKeywordForm).toHaveBeenCalled();
        expect(underTest.keywords).toEqual([]);
        expect(underTest.isShowEdit).toBeTruthy();
    });

    it('Method initAddKeywordForm SHOULD initialize form', () => {
        // when
        underTest.initAddKeywordForm();

        // then
        expect(underTest.addKeywordForm.get('keyword').value).toBeNull();
    });

    it('Method showEdit SHOULD show edit form and set correct data WHEN called', () => {
        // given
        underTest.keywords = ['keyword1', 'keyword2'];
        underTest.initKeywords = ['keyword1', 'keyword2'];
        underTest.isShowEdit = false;

        // when
        underTest.showEdit();

        // then
        expect(underTest.keywords).toEqual(underTest.initKeywords);
        expect(underTest.isShowEdit).toBeTruthy();
    });

    it('Method  keywordTransform SHOULD convert data to array WHEN called', () => {
        // given
        const keywords = 'keyword1, keyword2';

        // when
        const result = underTest.keywordTransform(keywords);

        // then
        expect(result).toEqual(['keyword1', 'keyword2']);
    });

    it('Method addKeyword SHOULD add keywords to list of keyword WHEN called', () => {
        // given
        underTest.addKeywordForm = new FormGroup({
            keyword: new FormControl(null, Validators.required),
        });
        underTest.addKeywordForm.get('keyword').setValue('keyword1, keyword2');
        underTest.keywords = ['keyword1'];

        // when
        underTest.addKeyword();

        // then
        expect(underTest.keywords).toEqual(['keyword1', 'keyword2']);
    });

    it('Method removeKeyword SHOULD remove keyword from list WHEN called', () => {
        // given
        underTest.keywords = initKeywords;

        // when
        underTest.removeKeyword(0);

        // then
        expect(underTest.keywords).toEqual(['keyword2']);
    });
});

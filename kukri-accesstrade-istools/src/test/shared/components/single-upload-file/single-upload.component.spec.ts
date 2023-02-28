import {LocalizationService, SingleUploadComponent} from '../../../../app';
import {inject, TestBed} from '@angular/core/testing';
import {ElementRef, EventEmitter} from '@angular/core';
import {of} from 'rxjs';

class MockLocalizationService {
    localize(message: string): string {
        return 'invalidFileFormat';
    }
}

class MockElementRef implements ElementRef {
    nativeElement = {
        click(): void {
            return;
        },
        files: [{
            type: 'text/csv'
        }]
    };
}

class MockEventEmitter extends EventEmitter<any> {
    emit = jasmine.createSpy('emit');
}

describe('SingleUploadComponent Test', () => {
    let underTest: SingleUploadComponent;
    const createMockFiles = (fileNames: string[], type: string): File[] => {
        const files: File[] = [];
        fileNames.forEach((fileName) => {
            const file = new File([], fileName, {type: type});
            files.push(file);
        });
        return files;
    };


    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                SingleUploadComponent,
                {provide: LocalizationService, useValue: new MockLocalizationService()},
            ]
        });
    });

    beforeEach(inject([LocalizationService],
        (
            localizationService: LocalizationService,
        ) => {
            underTest = new SingleUploadComponent(
                localizationService);
            underTest.onUploadFail = new MockEventEmitter();
            underTest.uploadFileInput = new MockElementRef();
        }));

    it('Method saveFiles should emit files if file type is text/csv', () => {
        //given
        const files = createMockFiles(['test.csv'], 'text/csv');
        spyOn(underTest.onFileUpload, 'emit').and.returnValue(of(files));
        spyOn(underTest, 'onFileChange').and.returnValue(of(files));
        spyOn(underTest, 'handleBrowseFile').and.stub();

        //when
        underTest.saveFiles(files);

        //then
        expect(underTest.files).toEqual(files);
        expect(underTest.onFileUpload.emit).toHaveBeenCalledWith(files);
    });

    it('Method clipText should return new string with new length ', () => {
        //given
        const name = 'this is sample text';
        const maxLength = 4;
        const last = 4;

        //when
        const result = underTest.clipText(name, maxLength, last);

        //then
        expect(result).toEqual('this....text');
    });
});